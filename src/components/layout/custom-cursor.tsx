"use client";

import { useEffect, useRef } from "react";

const HOVER = "a, button, [role=tab], label, summary";
const TEXT = "input, textarea, select";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ok = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const root = document.documentElement;
    let raf = 0, x = 0, y = 0, rx = 0, ry = 0;

    const follow = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(follow) : 0;
    };
    const move = (e: PointerEvent) => {
      if (!ok.matches || e.pointerType !== "mouse") return;
      const target = e.target as Element;
      // Text fields keep the normal I-beam, which is more precise.
      const show = !target.closest?.(TEXT);
      if (show && !root.classList.contains("has-cursor")) { rx = e.clientX; ry = e.clientY; }
      root.classList.toggle("has-cursor", show);
      x = e.clientX;
      y = e.clientY;
      // The dot tracks the pointer exactly. Only the ring trails.
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.dataset.hover = String(!!target.closest?.(HOVER));
      if (!raf) raf = requestAnimationFrame(follow);
    };
    const hide = () => root.classList.remove("has-cursor");

    addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", hide);
    ok.addEventListener("change", hide);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", hide);
      ok.removeEventListener("change", hide);
      hide();
    };
  }, []);

  return (
    <div aria-hidden>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
