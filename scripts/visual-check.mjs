// Screenshots every page at desktop and mobile widths and reports problems.
// Usage: node scripts/visual-check.mjs [--url http://localhost:3000] [--out dir] [--only home,about] [--theme light] [--reduced]
import { mkdirSync } from "node:fs";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const { values: a } = parseArgs({ options: {
  url: { type: "string", default: "http://localhost:3000" }, out: { type: "string", default: ".screenshots" },
  only: { type: "string" }, theme: { type: "string", default: "dark" }, reduced: { type: "boolean", default: false },
} });
const all = {
  home: "/", about: "/about", projects: "/projects", receptionist: "/projects/ai-receptionist", songzy: "/projects/songzy",
  pulse: "/projects/process-pulse", job24: "/projects/job24", experience: "/experience", education: "/education", contact: "/contact", lost: "/no-such-page",
};
const pages = Object.entries(all).filter(([n]) => !a.only || a.only.split(",").includes(n));
mkdirSync(a.out, { recursive: true });
const browser = await chromium.launch({ channel: process.platform === "win32" ? "msedge" : undefined, args: process.platform === "win32" ? ["--enable-gpu"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
let problems = 0;

async function check(size, name, path) {
  const mobile = size === 390;
  const ctx = await browser.newContext({
    viewport: { width: size, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile,
    reducedMotion: a.reduced ? "reduce" : "no-preference",
  });
  await ctx.addInitScript((t) => { localStorage.setItem("theme", t); sessionStorage.setItem("intro", "1"); }, a.theme);
  const page = await ctx.newPage(), log = [];
  page.on("console", (m) => { if (m.type() === "error" && !(name === "lost" && m.text().includes("404"))) log.push(m.text().slice(0, 300)); });
  page.on("pageerror", (e) => log.push(`${e}`.slice(0, 300)));
  await page.goto(a.url + path, { waitUntil: "load" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${a.out}/${name}-${size}-top.png` });
  // Scroll through so every reveal fires, then capture the full page.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 450) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(130); }
  await page.waitForTimeout(500);
  // Anything skipped by the fast scroll must appear once it is really on screen.
  const late = page.locator("[data-reveal]");
  for (let i = 0, n = await late.count(); i < n; i++) {
    const el = late.nth(i), dim = () => el.evaluate((e) => getComputedStyle(e).opacity < 0.9);
    if (!(await dim())) continue;
    await el.evaluate((e) => e.scrollIntoView({ block: "center" }));
    for (let k = 0; k < 12 && (await dim()); k++) await page.waitForTimeout(250);
  }
  const r = await page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const wide = [...document.querySelectorAll("main *, header *, footer *")].filter((e) => {
      const b = e.getBoundingClientRect();
      return b.width && b.right > w + 1 && !e.closest(".marquee, .aurora, [data-clip], [class*=overflow-hidden], [class*=overflow-x-auto]");
    }).slice(0, 4).map((e) => `${e.tagName}.${`${e.className}`.slice(0, 60)}`);
    const hidden = [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity < 0.9).length;
    // Nothing may sit on top of a heading, anywhere along its first line.
    const covered = [...document.querySelectorAll("main :is(h1, h2, h3):not(.sr-only)")].filter((e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      const text = document.createRange(); text.selectNodeContents(e);
      const line = [...text.getClientRects()].find((x) => x.width > 4);
      return line && [0.05, 0.25, 0.5, 0.75, 0.95].some((k) => {
        const hit = document.elementFromPoint(line.left + line.width * k, line.top + line.height / 2);
        return hit && !e.contains(hit) && !hit.contains(e);
      });
    }).map((e) => e.textContent);
    return { covered, overflow: document.documentElement.scrollWidth - w, wide, hidden };
  });
  // Off-screen sections are not painted (content-visibility), so force them for the full-page image.
  await page.addStyleTag({ content: "* { content-visibility: visible !important; }" });
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${a.out}/${name}-${size}.png`, fullPage: true });
  const bad = r.covered.length || r.overflow > 0 || r.wide.length || r.hidden || log.length;
  if (bad) problems++;
  console.log(`${bad ? "PROBLEM" : "ok     "} ${name} ${size}`, bad ? JSON.stringify({ ...r, log: [...new Set(log)] }) : "");
  await ctx.close();
}
const jobs = pages.flatMap(([n, p]) => [[1440, n, p], [390, n, p]]);
// Three at a time keeps it quick without starving the software renderer.
await Promise.all(Array.from({ length: 3 }, async () => { while (jobs.length) await check(...jobs.shift()); }));
await browser.close();
process.exit(problems ? 1 : 0);
