import { type Demo, step } from "./engine";

/** 404 page: a small robot scans the shelves for a page that isn't there. */
export const lostDemo: Demo = {
  still: 5.2,
  draw(g, time) {
    const t = time % 8, sweep = Math.sin(t * 1.15), x = 160 + sweep * 104, give = step(t, 6, 0.4);
    const blink = time % 2.7 < 0.12;
    g.text("4", 66, 66, { align: "center", size: 92, weight: 800, color: g.c.violet });
    g.text("4", 254, 66, { align: "center", size: 92, weight: 800, color: g.c.blue });
    g.ring(160, 62, 33, g.c.line, 13);
    g.ctx.beginPath();
    g.ctx.arc(160, 62, 33, time * 2.2, time * 2.2 + 1.6);
    g.ctx.strokeStyle = g.c.signal;
    g.ctx.lineWidth = 13;
    g.ctx.stroke();
    // Torch beam
    g.alpha(0.2 * (1 - give), () => {
      const dir = sweep > 0 ? 1 : -1;
      g.ctx.beginPath();
      g.ctx.moveTo(x, 136);
      g.ctx.lineTo(x + dir * 62, 116);
      g.ctx.lineTo(x + dir * 62, 168);
      g.ctx.closePath();
      g.ctx.fillStyle = g.c.signal;
      g.ctx.fill();
    });
    g.line([14, 168, 306, 168], g.c.line, 1.6);
    const y = 130 + Math.abs(Math.sin(time * 7)) * -3 * (1 - give);
    g.box(x - 17, y, 34, 26, 9, g.grad(x - 17, y, x + 17, y + 26));
    g.line([x, y, x, y - 8], g.c.muted, 2);
    g.dot(x, y - 10, 3, g.c.signal);
    [-7, 7].forEach((d) => (blink ? g.line([x + d - 3, y + 12, x + d + 3, y + 12], "#fff", 2) : g.dot(x + d + sweep * 2, y + 12, 3.4, "#fff")));
    const leg = Math.sin(time * 14) * 3 * (1 - give);
    g.line([x - 8, y + 26, x - 8 + leg, 167], g.c.muted, 3);
    g.line([x + 8, y + 26, x + 8 - leg, 167], g.c.muted, 3);
    g.alpha(give * (1 - step(t, 7.6, 0.3)), () => g.text("?", x + 26, y - 6, { size: 20, weight: 800, color: g.c.signal }));
  },
};
