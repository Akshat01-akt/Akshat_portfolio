import { type Demo, clamp, lerp, step } from "./engine";

/** Animated project covers. Illustrations, not product screenshots. */
export const coverDemos: Record<string, Demo> = {
  receptionist: {
    still: 5,
    draw(g, time) {
      const t = time % 8;
      for (let i = 0; i < 26; i++) { const e = 1 - Math.abs(i - 12.5) / 13, h = 4 + e * (Math.abs(Math.sin(time * 3 + i * 0.6)) * 30 + Math.abs(Math.sin(time * 5 + i)) * 12) * (t < 3 ? 1 : 0.3); g.box(20 + i * 5, 52 - h / 2, 2.8, h, 1.4, g.grad(20, 0, 150, 0)); }
      g.alpha(step(t, 1, 0.5), () => { g.box(20, 90, 130, 26, 9, g.c.soft); g.text("Friday at 10, please", 31, 103.5); });
      const ok = step(t, 5, 0.4);
      g.alpha(step(t, 3, 0.5), () => { g.box(20, 126, 130, 28, 9, ok > 0.5 ? g.c.signal : null, g.c.signal, 1.6); g.text(ok > 0.5 ? "Booked" : "Shall I book it?", 85, 140.5, { align: "center", weight: 700, color: ok > 0.5 ? g.c.onSignal : g.c.fg }); });
      g.box(174, 20, 128, 140, 12, g.c.surface, g.c.line, 1.4); ["M", "T", "W", "T", "F"].forEach((d, i) => g.text(d, 192 + i * 23, 36, { align: "center", size: 10, color: g.c.muted }));
      for (let i = 0; i < 25; i++) { const x = 183 + (i % 5) * 23, y = 48 + Math.floor(i / 5) * 21, taken = [1, 3, 7, 10, 13, 16, 22].includes(i), me = i === 9; g.box(x, y, 18, 16, 4, taken ? g.c.line : g.c.soft); if (me) { g.box(x, y, 18, 16, 4, null, g.c.violet, 1 + step(t, 2, 0.4)); g.alpha(ok, () => g.box(x, y, 18, 16, 4, g.c.signal)); } }
    },
  },
  songzy: {
    still: 3.2,
    draw(g, time) {
      const t = time % 6, cx = 84, cy = 88;
      for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, r = 42, h = 5 + Math.abs(Math.sin(time * 2.6 + i * 0.55)) * 16 + Math.abs(Math.sin(time * 4.1 + i * 1.3)) * 8; g.line([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx + Math.cos(a) * (r + h), cy + Math.sin(a) * (r + h)], i % 3 ? g.c.violet : g.c.blue, 3); }
      g.ctx.beginPath(); g.ctx.arc(cx, cy, 32, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - clamp(t / 3))); g.ctx.strokeStyle = g.c.signal; g.ctx.lineWidth = 3; g.ctx.stroke();
      g.text(`${Math.max(0, 3 - Math.floor(t))}`, cx, cy + 1, { align: "center", size: 28, weight: 800 });
      const pick = step(t, 3, 0.3); [96, 74, 110, 86].forEach((w, i) => { const y = 24 + i * 35, right = i === 2; g.box(176, y, 128, 27, 9, right && pick > 0.5 ? g.c.signal : g.c.surface, right && pick > 0.5 ? null : g.c.line); g.box(188, y + 11, w * 0.7, 5, 2.5, right && pick > 0.5 ? g.c.onSignal : g.c.muted); if (right) g.check(290, y + 13, 5, g.c.onSignal, pick); });
    },
  },
  pulse: {
    still: 3.4,
    draw(g, time) {
      const t = time % 7, ok = step(t, 3, 0.4), { ctx } = g, col = ok > 0.5 ? g.c.signal : g.c.violet;
      const B = (x: number, y: number, sx: number, sy: number) => g.line([x + 16 * sx, y, x, y, x, y + 16 * sy], col, 3); B(34, 22, 1, 1); B(142, 22, -1, 1); B(34, 158, 1, -1); B(142, 158, -1, -1);
      ctx.beginPath(); ctx.ellipse(88, 82, 28, 36, 0, 0, Math.PI * 2); ctx.strokeStyle = g.c.muted; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.arc(88, 168, 44, Math.PI * 1.17, Math.PI * 1.83); ctx.stroke();
      const mesh = [[74, 74], [102, 74], [88, 90], [76, 102], [100, 102], [88, 50], [64, 88], [112, 88], [88, 116]], E = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4], [5, 0], [5, 1], [6, 0], [6, 3], [7, 1], [7, 4], [8, 3], [8, 4]];
      const s = clamp((t - 0.4) / 2.2); g.alpha(s, () => E.forEach(([a, b]) => g.line([...mesh[a], ...mesh[b]], col, 0.9))); mesh.forEach(([x, y]) => g.dot(x, y, s * 2.6, col));
      if (s < 1) g.line([38, lerp(28, 152, (Math.sin(time * 2.6) + 1) / 2), 138, lerp(28, 152, (Math.sin(time * 2.6) + 1) / 2)], g.c.blue, 2.4);
      g.box(178, 26, 126, 42, 10, ok > 0.5 ? g.c.signal : g.c.surface, g.c.line); g.text(ok > 0.5 ? "Checked in" : "Checking in...", 194, 47.5, { weight: 700, size: 12, color: ok > 0.5 ? g.c.onSignal : g.c.fg });
      g.box(178, 78, 126, 76, 10, g.c.surface, g.c.line); for (let i = 0; i < 8; i++) { const h = 8 + (i * 37) % 26; g.box(191 + i * 13, 142 - h * step(t, 3.3 + i * 0.12, 0.4), 8, h * step(t, 3.3 + i * 0.12, 0.4), 2, g.grad(191, 0, 295, 0)); } g.text("Hours on site", 191, 92, { size: 10, color: g.c.muted });
    },
  },
  job24: {
    still: 4,
    draw(g, time) {
      const t = time % 7, k = step(t, 1.6, 0.8), tap = step(t, 1, 0.3) * (1 - step(t, 1.4, 0.3)), ap = step(t, 4.4, 0.4);
      g.box(18, 66, 134, 30, 10, g.c.soft, tap > 0.3 ? g.c.signal : null, 2); g.text("job24 / listing / 482", 30, 81.5, { size: 11, color: g.c.blue, weight: 600 });
      g.ring(120, 90, tap * 22, g.c.signal, 2); g.dot(120, 90, 4, g.c.fg);
      if (k > 0 && k < 1) for (let i = 0; i < 6; i++) g.alpha(1 - i / 6, () => g.dot(lerp(152, 214, clamp(k - i * 0.06)), 81 - Math.sin(clamp(k - i * 0.06) * Math.PI) * 34, 4, g.c.signal));
      g.phone(214, 12, 88, 156);
      g.alpha(1 - k, () => { for (let i = 0; i < 5; i++) g.box(221, 28 + i * 26, 74, 21, 5, g.c.soft); });
      g.alpha(k, () => { g.box(221, 26, 74, 38, 7, g.grad(221, 26, 295, 64)); g.box(228, 36, 34, 5, 2.5, "#fff"); g.box(228, 47, 50, 4, 2, "#ffffffaa"); for (let i = 0; i < 4; i++) g.box(224, 74 + i * 13, [66, 58, 64, 40][i], 5, 2.5, g.c.line); g.box(221, 136, 74, 22, 9, ap > 0.5 ? g.c.signal : null, g.c.signal, 1.6); g.text(ap > 0.5 ? "Applied" : "Apply", 258, 147.5, { align: "center", weight: 700, size: 10.5, color: ap > 0.5 ? g.c.onSignal : g.c.fg }); });
    },
  },
};
