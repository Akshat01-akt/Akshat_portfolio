import { type Demo, clamp, ease, lerp, rnd, step } from "./engine";

const TAU = Math.PI * 2;

export const aiDemos: Record<string, Demo> = {
  "LLM Agents": {
    still: 4.2,
    draw(g, time) {
      const t = time % 9;
      const lap = Math.min(2.999, t / 2.4);
      const done = step(t, 7.2, 0.5);
      const cx = 160, cy = 92, r = 56;
      const at = (k: number) => [cx + Math.cos(k * TAU - Math.PI / 2) * r * 1.55, cy + Math.sin(k * TAU - Math.PI / 2) * r];
      g.ctx.beginPath();
      g.ctx.ellipse(cx, cy, r * 1.55, r, 0, 0, TAU);
      g.ctx.strokeStyle = g.c.line;
      g.ctx.lineWidth = 1.5;
      g.ctx.stroke();
      const k = lap % 1;
      for (let i = 0; i < 16; i++) {
        const [x, y] = at(k - i * 0.012);
        g.alpha((1 - i / 16) * (1 - done), () => g.dot(x, y, 5 - i * 0.22, g.c.signal));
      }
      ["Think", "Act", "Observe"].forEach((n, i) => {
        const d = Math.abs(((k - i / 3 + 1.5) % 1) - 0.5);
        const [x, y] = at(i / 3);
        g.pill(n, x, y, 64, (1 - done) * clamp(1.3 - d * 6));
      });
      if (done < 0.5) g.text(`Step ${Math.floor(lap) + 1} of 3`, cx, cy, { align: "center", color: g.c.muted });
      else {
        g.check(cx, cy - 8, 9, g.c.signal, done);
        g.text("Goal met", cx, cy + 14, { align: "center", weight: 600 });
      }
    },
  },
  "Tool/Function Calling": {
    still: 5.4,
    draw(g, time) {
      const t = time % 7.5;
      g.alpha(step(t, 0.1), () => {
        g.box(12, 18, 132, 26, 9, g.c.soft);
        g.text("Weather in Kanpur?", 22, 31.5);
      });
      const code = 'city: "Kanpur"';
      const n = Math.floor(clamp((t - 1) / 1.4) * code.length);
      g.alpha(step(t, 0.8), () => {
        g.box(12, 66, 132, 58, 9, g.c.surface, g.c.line);
        g.text("get_weather({", 22, 80, { mono: true, size: 10, color: g.c.violet });
        g.text(code.slice(0, n), 32, 95, { mono: true, size: 10, color: g.c.blue });
        g.text("})", 22, 110, { mono: true, size: 10, color: g.c.violet });
      });
      const fire = step(t, 2.7, 0.7), back = step(t, 4, 0.7);
      ["get_weather", "send_email", "book_slot"].forEach((tool, i) => {
        const y = 40 + i * 50, chosen = i === 0;
        g.line([144, 95, 180, 95, 180, y, 214, y], chosen && t > 2.6 ? g.c.violet : g.c.line, 1.2);
        g.pill(tool, 262, y, 94, chosen ? step(t, 2.6, 0.4) * (1 - step(t, 6.9, 0.4)) : 0);
      });
      if (fire > 0 && back <= 0) g.dot(lerp(144, 214, fire), lerp(95, 40, fire), 4, g.c.signal);
      if (back > 0 && back < 1) g.dot(lerp(214, 78, back), lerp(40, 146, back), 4, g.c.signal);
      g.alpha(step(t, 4.6), () => {
        g.box(12, 138, 132, 26, 9, null, g.c.signal);
        g.text("It's 31°C and clear", 22, 151.5);
      });
    },
  },
  RAG: {
    still: 6.2,
    draw(g, time) {
      const t = time % 8;
      const hits = [1, 5, 6];
      const scan = clamp((t - 0.3) / 1.5);
      for (let i = 0; i < 9; i++) {
        const hi = hits.indexOf(i);
        const on = hi >= 0 && step(t, 0.6 + hi * 0.4, 0.3) > 0.5;
        const fly = hi >= 0 ? step(t, 2.2 + hi * 0.25, 0.8) : 0;
        const x = lerp(16 + (i % 3) * 32, 146, fly), y = lerp(32 + Math.floor(i / 3) * 42, 34 + hi * 38, fly);
        g.box(x, y, 24, 32, 4, g.c.surface, on ? g.c.signal : g.c.line, on ? 1.8 : 1);
        for (let l = 0; l < 3; l++) g.box(x + 5, y + 8 + l * 7, l === 2 ? 8 : 14, 2, 1, on ? g.c.signal : g.c.line);
      }
      if (scan > 0 && scan < 1) g.alpha(0.7, () => g.line([12, 28 + scan * 124, 112, 28 + scan * 124], g.c.blue, 2));
      g.text("Your documents", 62, 16, { align: "center", color: g.c.muted, size: 10 });
      g.text("Relevant", 158, 16, { align: "center", color: g.c.muted, size: 10 });
      g.text("Answer", 252, 16, { align: "center", color: g.c.muted, size: 10 });
      g.box(200, 32, 106, 116, 9, g.c.soft);
      [82, 70, 86, 54].forEach((w, i) => g.box(211, 48 + i * 18, w * clamp((t - 3.7 - i * 0.45) / 0.45), 5, 2.5, g.grad(211, 0, 300, 0)));
      g.alpha(step(t, 5.6, 0.4), () =>
        [0, 1, 2].forEach((i) => {
          g.box(211 + i * 24, 124, 18, 14, 4, null, g.c.signal);
          g.text(`${i + 1}`, 220 + i * 24, 131.5, { align: "center", size: 9.5, color: g.c.signal });
        }));
    },
  },
  "Prompt Engineering": {
    still: 6,
    draw(g, time) {
      const t = time % 8;
      let tight = 0;
      ["Write a summary", "+ for a new hire", "+ in 3 bullets", "+ like this example"].forEach((s, i) => {
        const k = step(t, 0.3 + i * 1.4, 0.5);
        if (i) tight += k / 3;
        g.alpha(k, () => {
          g.box(14, 24 + i * 35, 134, 27, 8, i ? g.c.surface : g.c.soft, i ? g.c.line : null);
          g.text(s, 24, 38 + i * 35, { color: i ? g.c.violet : g.c.fg });
        });
      });
      const cx = 236, cy = 90;
      [62, 42, 22].forEach((r) => g.ring(cx, cy, r, g.c.line));
      const spread = lerp(66, 11, tight);
      for (let i = 0; i < 26; i++) {
        const a = rnd(i) * TAU + time * 0.08, r = Math.sqrt(rnd(i + 50)) * spread;
        g.dot(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, tight > 0.9 ? g.c.signal : g.c.blue);
      }
    },
  },
  Guardrails: {
    still: 3.4,
    draw(g, time) {
      g.line([8, 76, 312, 76], g.c.line, 1.4, [4, 5]);
      let flash = "";
      ["Book a visit", "Show all patients", "Clinic hours?", "Delete records"].forEach((label, i) => {
        const p = ((time + i * 2) % 8) / 5.4;
        if (p > 1) return;
        const bad = i % 2 === 1;
        let x = -50 + p * 420, y = 76, a = 1;
        if (bad && x > 124) {
          const k = clamp((x - 124) / 110);
          x = 124 - k * 34;
          y = 76 + ease(k) * 76;
          a = 1 - clamp((k - 0.6) / 0.4);
          if (k < 0.35) flash = "bad";
        } else if (!bad && x > 120 && x < 215) flash = "ok";
        g.alpha(a, () => {
          g.box(x - 48, y - 13, 96, 26, 8, g.c.surface, bad && y > 77 ? g.c.bad : x > 176 ? g.c.signal : g.c.line, 1.4);
          g.text(label, x, y + 0.5, { align: "center", size: 10 });
        });
      });
      const col = flash === "bad" ? g.c.bad : flash === "ok" ? g.c.signal : g.c.violet;
      g.alpha(0.2, () => g.box(174, 26, 22, 100, 8, col));
      g.box(174, 26, 22, 100, 8, null, col, 2);
      g.text("Policy check", 185, 142, { align: "center", color: g.c.muted, size: 10 });
    },
  },
  "Voice Agents": {
    still: 6,
    draw(g, time) {
      const t = time % 8;
      const wave = (x: number, on: number, color: string) => {
        for (let i = 0; i < 13; i++) {
          const h = 4 + on * (Math.abs(Math.sin(time * 5 + i * 0.9)) * 30 + Math.abs(Math.sin(time * 8.3 + i * 1.7)) * 16);
          g.box(x + i * 5.6, 62 - h / 2, 3, h, 1.5, color);
        }
      };
      wave(18, clamp((t - 0.2) * 4) * (1 - step(t, 2.6, 0.3)), g.c.blue);
      wave(232, step(t, 4.8, 0.2) * (1 - step(t, 7.2, 0.3)), g.c.violet);
      const think = t > 2.6 && t < 4.8;
      g.ring(160, 62, 26, think ? g.c.signal : g.c.line, 2);
      for (let i = 0; i < 3; i++) g.dot(150 + i * 10, 62 + (think ? Math.sin(time * 7 - i) * 4 : 0), 3, think ? g.c.signal : g.c.muted);
      const q = "Any slots on Friday?", a = "Yes, 10 am is free.";
      g.box(14, 112, 136, 28, 9, g.c.soft);
      g.text(q.slice(0, Math.floor(clamp((t - 0.7) / 1.8) * q.length)), 24, 126.5);
      g.box(170, 112, 136, 28, 9, null, g.c.line);
      g.text(a.slice(0, Math.floor(clamp((t - 3.6) / 1.2) * a.length)), 180, 126.5);
    },
  },
  LangChain: {
    still: 5.7,
    draw(g, time) {
      const t = time % 7, w = 80;
      const snap = step(t, 0.3, 1), out = step(t, 6.4, 0.5);
      const gap = lerp(20, 0, snap * (1 - out));
      const run = (t - 1.6) / 1.4;
      ["Prompt", "Model", "Parser"].forEach((n, i) => {
        const x = 40 + i * w + (i - 1) * gap;
        const on = snap >= 1 && run < 3 ? clamp(1.4 - Math.abs(run - i - 0.5) * 1.6) : 0;
        g.box(x, 60, w, 48, 9, g.c.surface, g.c.line, 1.4);
        g.alpha(on, () => g.box(x, 60, w, 48, 9, g.grad(x, 60, x + w, 108)));
        g.text(n, x + w / 2, 84, { align: "center", weight: 650, size: 12, color: on > 0.5 ? "#fff" : g.c.fg });
      });
      [0, 1].forEach((i) => g.dot(40 + (i + 1) * w + (i - 0.5) * gap, 84, 6, i ? g.c.violet : g.c.blue));
      g.text("prompt | model | parser", 160, 32, { align: "center", mono: true, size: 11, color: g.c.muted });
      g.alpha(step(t, 5.2, 0.4) * (1 - out), () => g.text('{ "city": "Kanpur" }', 160, 140, { align: "center", mono: true, size: 11, color: g.c.signal }));
    },
  },
  Transformers: {
    still: 1,
    draw(g, time) {
      const words = ["The", "cat", "slept", "because", "it", "was", "tired"];
      const xs = [24, 60, 101, 153, 209, 247, 290];
      // Illustrative weights, one row per focused word.
      const rows: [number, number[]][] = [
        [4, [0.1, 1, 0.25, 0.15, 0, 0.2, 0.45]], [6, [0.05, 0.7, 0.5, 0.25, 0.6, 0.35, 0]],
        [2, [0.1, 0.9, 0, 0.5, 0.2, 0.1, 0.6]], [1, [0.5, 0, 0.8, 0.1, 0.6, 0.1, 0.4]],
      ];
      const seg = time / 2.4, [f, weights] = rows[Math.floor(seg) % 4];
      const k = ease((seg % 1) * 2.2) * (1 - clamp((seg % 1) * 8 - 7));
      const y = 128;
      weights.forEach((w, i) => {
        if (!w) return;
        g.alpha(k * (0.25 + w * 0.75), () =>
          g.curve(xs[f], y - 14, (xs[f] + xs[i]) / 2, y - 24 - Math.abs(xs[f] - xs[i]) * 0.85, xs[i], y - 14, w > 0.6 ? g.c.violet : g.c.blue, 0.8 + w * 4));
      });
      words.forEach((w, i) => {
        const on = i === f;
        if (on) g.box(xs[i] - 21, y - 11, 42, 22, 7, g.grad(xs[i] - 20, 0, xs[i] + 20, 0));
        g.text(w, xs[i], y + 0.5, { align: "center", weight: on ? 700 : 500, size: 12, color: on ? "#fff" : g.c.fg });
        if (!on) g.box(xs[i] - 13, y + 17, 26 * weights[i] * k, 3, 1.5, g.c.signal);
      });
    },
  },
  Embeddings: {
    still: 3,
    draw(g, time) {
      const t = time % 7;
      const sets: [string, number, number, string[]][] = [
        [g.c.blue, 74, 56, ["cat", "dog", "tiger"]],
        [g.c.violet, 238, 62, ["bus", "train", "car"]],
        [g.c.signal, 160, 134, ["mango", "apple", "grape"]],
      ];
      g.line([22, 12, 22, 166, 306, 166], g.c.line);
      const k = step(t, 0.5, 2) * (1 - step(t, 6.2, 0.8));
      sets.forEach(([color, cx, cy, ws], s) => {
        g.alpha(k * 0.14, () => g.dot(cx, cy, 40, color));
        ws.forEach((w, i) => {
          const id = s * 3 + i, a = (i / 3) * TAU + 0.5 + time * 0.12;
          const x = lerp(40 + rnd(id + 3) * 230, cx + Math.cos(a) * 24, k), y = lerp(24 + rnd(id + 21) * 130, cy + Math.sin(a) * 19, k);
          g.dot(x, y, 3.6, color);
          g.text(w, x + 7, y, { size: 10.5 });
        });
      });
    },
  },
  "Vector Search": {
    still: 3.4,
    draw(g, time) {
      const cycle = Math.floor(time / 5), t = time % 5;
      const qx = 80 + rnd(cycle + 9) * 160, qy = 55 + rnd(cycle + 33) * 70;
      const pts = Array.from({ length: 46 }, (_, i) => ({ x: 14 + rnd(i) * 292, y: 12 + rnd(i + 70) * 156 }))
        .map((p) => ({ ...p, d: Math.hypot(p.x - qx, p.y - qy) }))
        .sort((a, b) => a.d - b.d);
      const r = step(t, 0.8, 1.6) * (pts[4].d + 5), out = 1 - step(t, 4.5, 0.5);
      g.alpha(out * 0.12, () => g.dot(qx, qy, r, g.c.violet));
      g.alpha(out, () => g.ring(qx, qy, r, g.c.violet));
      pts.forEach((p, i) => {
        const hit = i < 5 && p.d < r && out > 0.3;
        if (hit) g.alpha(out, () => g.line([qx, qy, p.x, p.y], g.c.signal));
        g.dot(p.x, p.y, hit ? 4.4 : 2.6, hit ? g.c.signal : g.c.muted);
      });
      g.alpha(step(t, 0.2, 0.4) * out, () => {
        g.dot(qx, qy, 7, g.c.violet);
        g.pill("query", qx, qy - 21, 46, 1, 18);
      });
    },
  },
  "LLM Evals": {
    still: 7.4,
    draw(g, time) {
      const t = time % 8, second = t > 4, tt = second ? t - 4 : t;
      const fails = second ? [17] : [3, 8, 17, 20, 25];
      let pass = 0, seen = 0;
      for (let i = 0; i < 28; i++) {
        const x = 18 + (i % 7) * 27, y = 38 + Math.floor(i / 7) * 27, on = step(tt, 0.2 + i * 0.09, 0.2), bad = fails.includes(i);
        g.box(x, y, 21, 21, 5, g.c.surface, g.c.line);
        if (on > 0.5) { seen++; if (!bad) pass++; }
        g.alpha(on, () => (bad ? g.cross(x + 10.5, y + 10.5, 3.6, g.c.bad) : g.check(x + 11, y + 10.5, 4.5, g.c.signal, on)));
      }
      g.text(second ? "After a fix" : "First run", 18, 20, { color: g.c.muted });
      g.text(`${pass}`, 258, 74, { align: "center", size: 34, weight: 750 });
      g.text(`of ${seen} pass`, 258, 102, { align: "center", color: g.c.muted });
      g.box(222, 122, 72, 6, 3, g.c.soft);
      g.box(222, 122, (72 * pass) / 28, 6, 3, g.c.signal);
    },
  },
  "Context Engineering": {
    still: 6.6,
    draw(g, time) {
      const t = time % 8;
      g.box(170, 20, 136, 126, 11, g.c.soft, g.c.violet, 1.6);
      g.text("Context window", 238, 160, { align: "center", color: g.c.muted, size: 10 });
      const items: [string, number][] = [["User goal", 0], ["Old chit-chat", -1], ["Tool result", 1], ["Unused docs", -1], ["Rules", 2]];
      items.forEach(([n, slot], i) => {
        const keep = slot >= 0, k = step(t, 0.6 + i, 0.8), y0 = 22 + i * 28;
        const x = lerp(14, keep ? 180 : -10, k), y = keep ? lerp(y0, 34 + slot * 37, k) : y0;
        const inside = keep && k > 0.5;
        g.alpha(keep ? 1 : 1 - k * 0.8, () => {
          g.box(x, y, 116, 23, 7, inside ? g.grad(x, 0, x + 116, 0) : g.c.surface, inside ? null : g.c.line);
          g.text(n, x + 11, y + 12, { size: 10.5, weight: 600, color: inside ? "#fff" : g.c.fg });
          if (!keep && k > 0.05) g.line([x + 8, y + 12, x + 84, y + 12], g.c.bad, 1.6);
        });
      });
    },
  },
  "Hallucination Mitigation": {
    still: 4.4,
    draw(g, time) {
      const t = time % 8, gone = step(t, 5, 0.7);
      const rows: [string, boolean][] = [["Open 9 to 6 on weekdays", true], ["Free parking for all", false], ["Closed on Sundays", true]];
      rows.forEach(([s, ok], i) => {
        const k = step(t, 0.9 + i * 1.1, 0.6);
        const y = 34 + i * 42 - (i === 2 ? gone * 42 : 0);
        g.alpha(ok ? 1 : 1 - gone, () => {
          g.box(14, y, 156, 30, 8, g.c.surface, k > 0.6 ? (ok ? g.c.signal : g.c.bad) : g.c.line, 1.4);
          g.text(s, 24, y + 15.5);
          if (ok) {
            if (k > 0) g.line([170, y + 15, lerp(170, 228, k), lerp(y + 15, i ? 132 : 50, k)], g.c.signal, 1.6);
          } else if (k > 0.5) {
            g.line([24, y + 15.5, 24 + 100 * step(t, 3, 0.6), y + 15.5], g.c.bad, 1.6);
            g.text("No source", 180, y + 15.5, { color: g.c.bad, size: 10.5, weight: 600 });
          }
        });
      });
      g.box(228, 33, 80, 34, 7, g.c.soft);
      g.text("Hours page", 268, 50.5, { align: "center", size: 10.5 });
      g.box(228, 115, 80, 34, 7, g.c.soft);
      g.text("Holiday list", 268, 132.5, { align: "center", size: 10.5 });
    },
  },
};
