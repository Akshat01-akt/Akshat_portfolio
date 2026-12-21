"use client";

import { useEffect, useRef } from "react";
import { buildNetwork, buildParticles } from "./shapes";

/** 2D version of the hero for phones and reduced motion. No WebGL, no three.js. */
export function FieldLite({ shape, still }: { shape: number; still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(shape);
  const repaint = useRef<(() => void) | null>(null);
  useEffect(() => { target.current = shape; repaint.current?.(); }, [shape]);

  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const N = 340, { net, phone, seed, tint } = buildParticles(N), { edges } = buildNetwork();
    let morph = target.current, time = 0, last = 0, raf = 0, visible = false, colors: string[] = [];
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      colors = ["--blue", "--violet", "--signal"].map((n) => css.getPropertyValue(n).trim());
    };

    const paint = () => {
      const { width: w, height: h } = canvas, s = Math.min(w / 4.6, h / 3.7);
      const yaw = (morph > 0.5 ? -0.3 : 0.42) + (still ? 0 : Math.sin(time * 0.4) * 0.15), cos = Math.cos(yaw), sin = Math.sin(yaw);
      const px = (x: number, y: number, z: number): [number, number] => {
        const zz = z * cos - x * sin, f = 6 / (6 - zz);
        return [w / 2 + (x * cos + z * sin) * f * s, h / 2 - y * f * s];
      };
      ctx.clearRect(0, 0, w, h);
      const wire = Math.max(0, 1 - morph * 2.4);
      if (wire > 0) {
        ctx.lineWidth = s * 0.008;
        ctx.strokeStyle = colors[0];
        ctx.globalAlpha = 0.26 * wire;
        ctx.beginPath();
        edges.forEach(([a, b]) => { ctx.moveTo(...px(...a)); ctx.lineTo(...px(...b)); });
        ctx.stroke();
        ctx.fillStyle = colors[2];
        ctx.globalAlpha = wire;
        edges.forEach(([a, b], i) => {
          if (i % 4) return;
          const k = (time * 0.3 + i * 0.137) % 1;
          ctx.beginPath();
          ctx.arc(...px(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k), s * 0.02, 0, 7);
          ctx.fill();
        });
      }
      for (let i = 0; i < N; i++) {
        let k = Math.max(0, Math.min(1, morph * 1.7 - seed[i] * 0.7));
        k = k * k * (3 - 2 * k);
        const j = i * 3, at = (o: number) => net[j + o] + (phone[j + o] - net[j + o]) * k;
        ctx.fillStyle = colors[tint[i] > 1.5 ? 2 : tint[i] > 0.5 ? 1 : 0];
        ctx.globalAlpha = 0.5 + seed[i] * 0.5;
        ctx.beginPath();
        ctx.arc(...px(at(0), at(1), at(2)), s * (0.013 + seed[i] * 0.016), 0, 7);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // 30 frames a second is plenty here and saves battery.
      if (now - last < 30) return;
      const dt = Math.min(0.06, (now - (last || now)) / 1000);
      last = now;
      time += dt;
      const d = target.current - morph;
      morph += Math.sign(d) * Math.min(Math.abs(d), dt / 1.4);
      paint();
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (visible && !still) raf = requestAnimationFrame(loop);
    };
    const jump = () => { if (still) { morph = target.current; paint(); } };
    repaint.current = jump;

    readColors();
    const size = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      paint();
    });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    const theme = new MutationObserver(() => { readColors(); paint(); });
    size.observe(canvas);
    seen.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { cancelAnimationFrame(raf); size.disconnect(); seen.disconnect(); theme.disconnect(); repaint.current = null; };
  }, [still]);

  return <canvas ref={ref} aria-hidden="true" className="size-full" />;
}
