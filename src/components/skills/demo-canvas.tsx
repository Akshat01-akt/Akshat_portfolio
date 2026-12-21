"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { demos } from "./demos";
import { G, H, W, type Palette } from "./demos/engine";

/** One animation loop shared by every canvas on the page. */
const active = new Set<(now: number) => void>();
let raf = 0;
function loop(now: number) {
  active.forEach((fn) => fn(now));
  raf = active.size ? requestAnimationFrame(loop) : 0;
}
function start(fn: (now: number) => void) {
  active.add(fn);
  if (!raf) raf = requestAnimationFrame(loop);
}

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const v = (n: string) => css.getPropertyValue(n).trim();
  return {
    fg: v("--foreground"), muted: v("--muted-foreground"), blue: v("--blue"), violet: v("--violet"),
    signal: v("--signal"), bad: v("--destructive"), surface: v("--surface"), line: v("--input"),
    soft: v("--demo-soft"), gradA: v("--grad-a"), gradB: v("--grad-b"), onSignal: v("--on-signal"), font: getComputedStyle(document.body).fontFamily,
  };
}

/** Decorative: always pair it with visible text that says the same thing. */
export function DemoCanvas({ name, className }: { name: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const demo = demos[name];
    if (!canvas || !ctx || !demo) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let g = new G(ctx, readPalette());
    let visible = false;
    // Begin partway in, so a card is never seen on an empty first frame.
    let elapsed = demo.still * 0.55;
    let last = 0;

    const paint = (t: number) => {
      const s = Math.min(canvas.width / W, canvas.height / H);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(s, 0, 0, s, (canvas.width - W * s) / 2, (canvas.height - H * s) / 2);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      demo.draw(g, t);
    };
    const tick = (now: number) => {
      // Cap the delta so a background tab resumes where it stopped.
      elapsed += Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      paint(elapsed);
    };
    const sync = () => {
      active.delete(tick);
      last = 0;
      if (!visible) return;
      if (reduced.matches) paint(demo.still);
      else start(tick);
    };
    // Nothing is measured or drawn until the card comes near the screen.
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      paint(reduced.matches ? demo.still : elapsed);
    });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) resize.observe(canvas); sync(); }, { rootMargin: "60px" });
    const theme = new MutationObserver(() => { g = new G(ctx, readPalette()); paint(reduced.matches ? demo.still : elapsed); });

    seen.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    reduced.addEventListener("change", sync);
    return () => {
      active.delete(tick);
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, [name]);

  return <canvas ref={ref} aria-hidden="true" className={cn("block aspect-video w-full", className)} />;
}
