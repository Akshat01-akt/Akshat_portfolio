"use client";

import { useEffect, useRef } from "react";
import { whenSettled } from "@/lib/when-settled";
import type { Frame, SceneName } from "./scenes";

/** Animated background behind a whole page. Decorative, so it loads last and stops whenever it isn't seen. */
export function Backdrop({ scene }: { scene: SceneName }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)"), small = matchMedia("(max-width: 800px)").matches;
    const gap = 1000 / (small ? 20 : 30);
    const f: Frame = { t: 6, px: -9999, py: -9999, scroll: 0, blue: "", violet: "", signal: "" };
    let draw: ((c: CanvasRenderingContext2D, f: Frame) => void) | undefined;
    let raf = 0, last = 0, dpr = 1, scrolled = 0, w = 0, h = 0, gone = false, stop = () => {};

    const paint = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      draw?.(ctx, f);
      ctx.globalAlpha = 1;
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < gap - 2) return;
      // Hold still while the page scrolls, so scrolling gets the whole frame.
      if (now - scrolled < 140) { last = now; return; }
      // Cap the step so a background tab resumes where it stopped.
      f.t += Math.min(0.1, (now - last) / 1000);
      f.scroll += (scrollY - f.scroll) * 0.12;
      last = now;
      paint();
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (reduced.matches) return paint();
      last = performance.now();
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    const colors = () => {
      const css = getComputedStyle(document.documentElement);
      f.blue = css.getPropertyValue("--blue").trim(); f.violet = css.getPropertyValue("--violet").trim(); f.signal = css.getPropertyValue("--backdrop-signal").trim();
    };

    const begin = async () => {
      const { scenes } = await import("./scenes");
      if (gone) return;
      const size = new ResizeObserver(() => {
        w = canvas.clientWidth; h = canvas.clientHeight;
        dpr = small ? 1 : 0.8; // Faint and behind everything, so full sharpness is wasted work.
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        draw = scenes[scene](w, h);
        paint();
      });
      const theme = new MutationObserver(() => { colors(); paint(); });
      const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { f.px = e.clientX; f.py = e.clientY; } };
      const scroll = () => { scrolled = performance.now(); };
      const leave = () => { f.px = f.py = -9999; };
      colors();
      size.observe(canvas);
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      addEventListener("scroll", scroll, { passive: true });
      addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      document.addEventListener("visibilitychange", sync);
      reduced.addEventListener("change", sync);
      canvas.dataset.ready = "";
      sync();
      stop = () => {
        size.disconnect(); theme.disconnect();
        removeEventListener("scroll", scroll);
        removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
        document.removeEventListener("visibilitychange", sync);
        reduced.removeEventListener("change", sync);
      };
    };
    const cancel = whenSettled(begin, 2500);
    return () => {
      gone = true;
      cancel();
      cancelAnimationFrame(raf);
      stop();
    };
  }, [scene]);

  return <canvas ref={ref} data-backdrop={scene} aria-hidden="true" className="backdrop" />;
}
