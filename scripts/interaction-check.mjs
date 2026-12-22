// Drives the interactive parts and runs an accessibility scan.
// Usage: node scripts/interaction-check.mjs [url] [name filter, e.g. a11y]
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const only = process.argv[3];
const url = process.argv[2] ?? "http://localhost:3000", out = ".screenshots/interactions";
mkdirSync(out, { recursive: true });
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const browser = await chromium.launch({ channel: process.platform === "win32" ? "msedge" : undefined, args: process.platform === "win32" ? ["--enable-gpu"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
let failed = 0;
const open = async (path, { theme = "dark", mobile = false, reduced = false } = {}) => {
  const ctx = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? "reduce" : "no-preference" });
  await ctx.addInitScript((t) => { if (!localStorage.getItem("theme")) localStorage.setItem("theme", t); sessionStorage.setItem("intro", "1"); }, theme);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => { failed++; console.log("PAGE ERROR", path, `${e}`.slice(0, 200)); });
  await page.goto(url + path);
  return page;
};
const test = async (name, fn) => {
  if (only && !name.includes(only)) return;
  try { await fn(); console.log("ok   ", name); } catch (e) { failed++; console.log("FAIL ", name, `${e.message}`.split("\n").slice(0, 4).join(" | ")); }
};
const must = (v, msg) => { if (!v) throw new Error(msg); };

const suites = [
  () => test("agent waits for confirmation, then books", async () => {
    const p = await open("/", { mobile: true });
    const b = p.getByRole("button", { name: "Confirm", exact: true });
    await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(2500);
    must(!(await p.getByText("Done. You're booked").count()), "booked before confirmation");
    await b.click(); await p.getByText("Done. You're booked").waitFor({ timeout: 6000 });
    await p.getByRole("button", { name: "Try to break it" }).click();
    await p.getByText("I only have access").waitFor({ timeout: 4000 });
    await p.context().close();
  }),
  () => test("architecture stops at the gate, then continues", async () => {
    const p = await open("/projects/ai-receptionist", { mobile: true });
    await p.getByRole("button", { name: /^Confirmation/ }).click();
    const b = p.getByRole("button", { name: "Confirm booking" }); await b.waitFor();
    await p.screenshot({ path: `${out}/gate.png` });
    await b.click(); await p.getByText("Row locks and unique constraints stop").waitFor({ timeout: 4000 });
    await p.context().close();
  }),
  () => test("project filter", async () => {
    const p = await open("/projects");
    for (const [f, n] of [["AI", 1], ["Flutter", 3], ["Full-stack", 1], ["All", 4]]) {
      await p.getByRole("button", { name: f, exact: true }).click(); const cards = p.locator("section[aria-labelledby='all-projects'] ul h3");
      for (let k = 0; k < 25 && (await cards.count()) !== n; k++) await p.waitForTimeout(200);
      must((await cards.count()) === n, `${f} should show ${n}, shows ${await cards.count()}`);
    }
    await p.context().close();
  }),
  () => test("contact form: errors, then hands the message to the email app", async () => {
    const p = await open("/contact");
    const send = p.getByRole("button", { name: "Send by email" });
    // Record the mailto link instead of launching a real email app.
    await p.evaluate(() => document.addEventListener("click", (e) => { const l = e.target.closest?.("a[href^=mailto]"); if (l) { e.preventDefault(); window.mail = l.href; } }, true));
    await send.click(); await p.getByText("Enter your name.").waitFor();
    must(await p.locator("#name").evaluate((e) => e === document.activeElement), "focus should move to first error");
    await p.fill("#name", "Test Person"); await p.fill("#email", "test@example.com"); await p.fill("#message", "Hello, this is a test message.");
    must(!(await p.getByText("Enter your name.").count()), "error should clear");
    await send.click(); await p.getByText("ready in your email app").waitFor();
    const mail = new URL(await p.evaluate(() => window.mail));
    must(mail.pathname === "akshattripathi630664@gmail.com", `wrong address: ${mail.pathname}`);
    must(mail.searchParams.get("subject").includes("Test Person") && mail.searchParams.get("body").includes("this is a test message") && mail.searchParams.get("body").includes("test@example.com"), "message not carried over");
    await p.screenshot({ path: `${out}/form.png` }); await p.context().close();
  }),
  () => test("mobile menu navigates and scrolls to top", async () => {
    const p = await open("/", { mobile: true });
    await p.evaluate(() => scrollTo(0, 1500));
    await p.getByRole("button", { name: "Open menu" }).click(); await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}/menu.png` });
    await p.getByRole("dialog").getByRole("link", { name: "Education" }).click();
    await p.waitForURL("**/education"); await p.waitForTimeout(900);
    must((await p.evaluate(() => scrollY)) < 5, "should start at top"); await p.context().close();
  }),
  () => test("desktop navigation resets scroll, theme persists", async () => {
    const p = await open("/about");
    await p.mouse.wheel(0, 1600); await p.waitForTimeout(700);
    await p.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Experience" }).click();
    await p.waitForURL("**/experience"); await p.waitForTimeout(1200);
    must((await p.evaluate(() => scrollY)) < 5, "should start at top");
    await p.getByRole("button", { name: /Switch between/ }).click(); await p.reload();
    must(await p.evaluate(() => document.documentElement.classList.contains("light")), "theme should persist"); await p.context().close();
  }),
  () => test("resume downloads as a PDF", async () => {
    const p = await open("/"); const [d] = await Promise.all([p.waitForEvent("download"), p.getByRole("link", { name: "Download Resume" }).first().click()]);
    must(readFileSync(await d.path()).subarray(0, 5).toString() === "%PDF-", "not a PDF"); await p.context().close();
  }),
  () => test("screenshots open, step with arrow keys and return focus", async () => {
    const p = await open("/projects/job24"); const first = p.getByRole("button", { name: "Enlarge: Home" }), d = p.getByRole("dialog");
    await first.scrollIntoViewIfNeeded(); await first.click(); await d.getByRole("heading", { name: "Home" }).waitFor();
    await p.waitForFunction(() => document.querySelector("[role=dialog] img")?.naturalWidth > 0, null, { timeout: 8000 }); must((await d.locator("img").boundingBox()).height > 300, "phone screen too small");
    await p.keyboard.press("ArrowRight"); await d.getByRole("heading", { name: "All jobs" }).waitFor(); await p.waitForTimeout(900);
    await p.screenshot({ path: `${out}/lightbox.png` });
    await p.keyboard.press("Escape"); await d.waitFor({ state: "hidden" }); await p.waitForTimeout(300);
    must(await first.evaluate((e) => e === document.activeElement), "focus should return to the screenshot"); await p.context().close();
  }),
  () => test("project links are right, and no placeholders remain", async () => {
    const p = await open("/"), want = { "ai-receptionist": "github.com/Akshat01-akt/appointment_chatbot", songzy: "github.com/Akshat01-akt/song_guessor", "process-pulse": "id=com.processpulse.hrms", job24: "id=com.sigmastaffing.job24" };
    for (const path of ["/", "/about", "/projects", "/experience", "/education", "/contact", ...Object.keys(want).map((x) => `/projects/${x}`)]) {
      await p.goto(url + path); must(!/placeholder:|link needed/i.test(await p.locator("body").textContent()), `placeholder on ${path}`);
      const w = want[path.split("/")[2]]; if (w) must(await p.locator(`header a[href$="${w}"]`).count() === 1, `link missing on ${path}`);
    }
    await p.goto(`${url}/projects/songzy`); must(await p.locator("header a[href=\"https://song-guessor.vercel.app/login\"]").count() === 1, "Songzy live link missing");
    await p.context().close();
  }),
  () => test("AI Receptionist shows its web app screens", async () => {
    const p = await open("/projects/ai-receptionist"); const first = p.getByRole("button", { name: "Enlarge: Landing page" });
    await first.scrollIntoViewIfNeeded(); must(await p.locator("li .browser img").count() === 8, "expected 8 screens");
    await first.click(); const d = p.getByRole("dialog"); await d.getByRole("heading", { name: "Landing page" }).waitFor();
    await p.waitForFunction(() => { const i = document.querySelector("[role=dialog] img"); return i?.complete && i.naturalWidth > 0; }, null, { timeout: 8000 });
    const box = await d.locator("img").boundingBox(); must(box && box.height > 300, `screen too small: ${box?.height}`);
    await p.screenshot({ path: `${out}/receptionist-lightbox.png` }); await p.context().close();
  }),
  () => test("certificate opens and returns focus", async () => {
    const p = await open("/education"); const b = p.getByRole("button", { name: "Enlarge the certificate" }), d = p.getByRole("dialog");
    await b.scrollIntoViewIfNeeded(); await b.click(); await d.waitFor(); await p.waitForTimeout(900);
    await p.screenshot({ path: `${out}/certificate.png` });
    await p.keyboard.press("Escape"); await d.waitFor({ state: "hidden" }); await p.waitForTimeout(300);
    must(await b.evaluate((e) => e === document.activeElement), "focus should return to the certificate"); await p.context().close();
  }),
  ...[[1440, 900], [390, 844], [844, 390]].map(([width, height]) => () => test(`splash ${width}: plays once, leaves by itself`, async () => {
    const p = await (await browser.newContext({ viewport: { width, height }, isMobile: width < 1000, hasTouch: width < 1000 })).newPage(), s = p.locator(".intro");
    await p.goto(url, { waitUntil: "commit" }); await s.waitFor({ state: "visible" });
    await p.waitForTimeout(1500); await p.screenshot({ path: `${out}/splash-${width}.png` });
    const off = await p.evaluate(() => [...document.querySelectorAll(".intro-stage > *")].filter((e) => { const b = e.getBoundingClientRect(); return b.left < 0 || b.top < 0 || b.right > innerWidth || b.bottom > innerHeight; }).map((e) => e.className));
    must(!off.length, `off screen: ${off}`);
    await s.waitFor({ state: "hidden", timeout: 6000 });
    must(await p.locator("h1").isVisible(), "page should show"); await p.reload(); await p.waitForTimeout(300);
    must(!(await s.isVisible()), "should not repeat"); await p.context().close();
  })),
  ...["key", "tap"].map((how) => () => test(`splash skips on ${how}`, async () => {
    const p = await (await browser.newContext()).newPage(), s = p.locator(".intro");
    // Switch off the splash's own timer, so only the key or tap can end it.
    await p.addInitScript(() => { const set = window.setTimeout; window.setTimeout = (fn, ms, ...a) => (fn.name === "out" ? 0 : set(fn, ms, ...a)); });
    await p.goto(url); await p.waitForTimeout(4500); must(await s.isVisible(), "should still be playing");
    if (how === "key") await p.keyboard.press("Escape"); else await p.mouse.click(640, 40);
    await s.waitFor({ state: "hidden", timeout: 5000 }); must(new URL(p.url()).pathname === "/", "the tap reached the page");
    await p.context().close();
  })),
  () => test("each page draws its own moving background", async () => {
    const p = await open("/"), seen = new Set();
    for (const path of ["/", "/about", "/projects", "/experience", "/education", "/contact", ...["ai-receptionist", "songzy", "process-pulse", "job24"].map((x) => `/projects/${x}`)]) {
      await p.goto(url + path); const c = p.locator("canvas[data-backdrop][data-ready]"); await c.waitFor({ state: "attached", timeout: 9000 });
      const grab = () => c.evaluate((e) => e.toDataURL().length + e.toDataURL().slice(-4000)); const one = await grab(); await p.waitForTimeout(400);
      must(one !== (await grab()), `${path} is not moving`); seen.add(await c.getAttribute("data-backdrop"));
    }
    must(seen.size === 10, `expected 10 different backgrounds, got ${seen.size}`); await p.context().close();
  }),
  () => test("hero forms a phone", async () => {
    const p = await open("/"); await p.locator("[data-hero-mode='3d'] canvas").waitFor({ timeout: 12000 });
    await p.waitForTimeout(3500); await p.screenshot({ path: `${out}/hero-net.png` });
    await p.getByRole("button", { name: "Apps", exact: true }).click(); await p.waitForTimeout(6000);
    await p.screenshot({ path: `${out}/hero-phone.png` }); await p.context().close();
  }),
  () => test("reduced motion: no 3D, no intro, content visible", async () => {
    const p = await open("/", { reduced: true }); await p.evaluate(() => sessionStorage.clear()); await p.reload();
    must(!(await p.locator(".intro").isVisible()), "splash should not play"); await p.locator("[data-hero-mode='still'] canvas").waitFor();
    await p.screenshot({ path: `${out}/reduced.png` }); await p.context().close();
  }),
  ...["agentic", "ml", "backend", "data", "devops", "languages"].map((id, i) => () => test(`skills: ${id}`, async () => {
    const p = await open("/about", { theme: i % 2 ? "light" : "dark" });
    const tab = p.getByRole("tab").nth(i); await tab.scrollIntoViewIfNeeded(); await tab.click(); await p.waitForTimeout(2600);
    await p.getByRole("tabpanel").screenshot({ path: `${out}/skills-${id}.png` }); await p.context().close();
  })),
  ...["/", "/about", "/projects", "/projects/songzy", "/projects/process-pulse", "/experience", "/education", "/contact"].flatMap((path) => ["dark", "light"].map((theme) => () => test(`a11y ${path} ${theme}`, async () => {
    const p = await open(path, { theme, reduced: true }); await p.waitForTimeout(500);
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 700) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(60); }
    // Fading text measures as low contrast, so bring every reveal on screen and let it finish.
    const items = p.locator("[data-reveal]");
    for (let i = 0, n = await items.count(); i < n; i++) {
      const dim = () => items.nth(i).evaluate((e) => getComputedStyle(e).opacity < 0.999);
      if (!(await dim())) continue;
      await items.nth(i).evaluate((e) => e.scrollIntoView({ block: "center" }));
      for (let k = 0; k < 20 && (await dim()); k++) await p.waitForTimeout(150);
    }
    await p.evaluate(axe);
    const v = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"] })).violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].html.slice(0, 110)} ${x.nodes[0].any[0]?.message?.slice(0, 120) ?? ""}`));
    await p.context().close(); must(!v.length, v.join(" || "));
  }))),
];
await Promise.all(Array.from({ length: 4 }, async () => { while (suites.length) await suites.shift()(); }));
await browser.close();
console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
