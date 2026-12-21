import { type Demo, clamp, ease, lerp, step } from "./engine";

export const toolDemos: Record<string, Demo> = {
  Docker: {
    still: 4.6,
    draw(g, time) {
      const t = time % 8;
      ["Base image", "Dependencies", "App code"].forEach((n, i) => {
        const k = step(t, 0.2 + i * 0.7, 0.6), y = lerp(-30, 124 - i * 32, k);
        g.alpha(k, () => { g.box(16, y, 116, 28, 6, i === 2 ? g.grad(16, 0, 132, 0) : g.c.surface, i === 2 ? null : g.c.line); g.text(n, 74, y + 14.5, { align: "center", weight: 600, color: i === 2 ? "#fff" : g.c.fg }); });
      });
      g.alpha(step(t, 2.4, 0.4), () => { g.line([140, 106, 176, 106], g.c.signal, 2); g.line([170, 100, 176, 106, 170, 112], g.c.signal, 2); });
      ["Laptop", "Server", "Cloud"].forEach((n, i) => {
        const k = step(t, 2.8 + i * 0.5, 0.5), y = 18 + i * 50;
        g.alpha(k, () => {
          g.box(190, y, 114, 42, 8, g.c.soft, g.c.signal);
          for (let b = 0; b < 3; b++) g.box(200, y + 9 + b * 9, 26, 6, 2, b === 0 ? g.c.violet : g.c.muted);
          g.text(n, 238, y + 21.5, { size: 11 });
          g.dot(292, y + 21, 3 + Math.sin(time * 4 + i) * 0.7, g.c.signal);
        });
      });
    },
  },
  Git: {
    still: 5,
    draw(g, time) {
      const t = time % 8, main = [30, 90, 150, 270], feat = [130, 180, 220];
      const p = clamp(t / 4.5), X = lerp(20, 300, p), Y = 122, F = 56;
      g.line([20, Y, X, Y], g.c.blue, 3);
      g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(0, 0, X, 180); g.ctx.clip();
      g.ctx.beginPath(); g.ctx.moveTo(90, Y); g.ctx.bezierCurveTo(110, Y, 106, F, 130, F); g.ctx.lineTo(220, F); g.ctx.bezierCurveTo(250, F, 244, Y, 270, Y);
      g.ctx.strokeStyle = g.c.violet; g.ctx.lineWidth = 3; g.ctx.stroke(); g.ctx.restore();
      main.forEach((x, i) => { const k = clamp((X - x) / 14); g.dot(x, Y, 7 * ease(k), i === 3 ? g.c.signal : g.c.blue); if (i === 3 && k >= 1) g.ring(x, Y, 7 + ((time * 9) % 12), g.c.signal, 1); });
      feat.forEach((x) => g.dot(x, F, 7 * ease((X - x) / 14), g.c.violet));
      g.text("main", 30, Y + 22, { align: "center", size: 10.5, color: g.c.muted });
      g.alpha(clamp((X - 130) / 30), () => g.text("feature", 175, F - 22, { align: "center", size: 10.5, color: g.c.muted }));
      g.alpha(clamp((X - 272) / 20), () => g.text("merged", 270, Y + 22, { align: "center", size: 10.5, weight: 650, color: g.c.signal }));
    },
  },
  "AWS (EC2, S3)": {
    still: 2.2,
    draw(g, time) {
      g.text("EC2", 84, 20, { align: "center", color: g.c.muted });
      for (let i = 0; i < 3; i++) {
        const y = 34 + i * 38;
        g.box(24, y, 120, 31, 7, g.c.surface, g.c.line);
        for (let b = 0; b < 9; b++) { const h = 4 + Math.abs(Math.sin(time * 2 + b * 0.8 + i * 2)) * 14; g.box(34 + b * 9, y + 24 - h, 5, h, 1.5, b % 2 ? g.c.violet : g.c.blue); }
        g.dot(132, y + 15.5, 3, g.c.signal);
      }
      g.text("S3", 248, 20, { align: "center", color: g.c.muted });
      const fill = ((time * 0.12) % 1) * 50;
      const { ctx } = g;
      const bucket = () => { ctx.beginPath(); ctx.moveTo(210, 66); ctx.lineTo(222, 140); ctx.lineTo(274, 140); ctx.lineTo(286, 66); };
      ctx.save(); bucket(); ctx.clip(); g.alpha(0.55, () => g.box(200, 136 - fill, 100, 70, 0, g.grad(210, 0, 286, 0))); ctx.restore();
      bucket(); ctx.strokeStyle = g.c.muted; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(248, 66, 38, 8, 0, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 3; i++) { const p = (time * 0.4 + i / 3) % 1; g.alpha(1 - clamp(p * 5 - 4), () => g.box(lerp(146, 240, p), lerp(84, 78, p) - Math.sin(p * Math.PI) * 46, 13, 16, 3, g.c.signal)); }
    },
  },
  Railway: {
    still: 5.4,
    draw(g, time) {
      const t = time % 7.5, xs = [48, 160, 272], p = step(t, 0.6, 1) + step(t, 3.4, 1);
      g.line([48, 74, 272, 74], g.c.line, 3);
      for (let i = 0; i < 24; i++) g.line([50 + i * 9.6, 69, 50 + i * 9.6, 79], g.c.line, 1.2);
      g.line([48, 74, lerp(48, 272, p / 2), 74], g.c.violet, 3);
      ["Push", "Build", "Live"].forEach((n, i) => { const on = p >= i - 0.02; g.dot(xs[i], 74, 10, on ? (i === 2 ? g.c.signal : g.c.violet) : g.c.line); g.text(n, xs[i], 48, { align: "center", weight: 650, color: on ? g.c.fg : g.c.muted }); });
      const x = lerp(48, 272, p / 2);
      g.box(x - 21, 62, 42, 23, 8, g.grad(x - 21, 0, x + 21, 0)); [-11, 0, 11].forEach((d) => g.box(x + d - 3.5, 67, 7, 7, 2, "#fff"));
      g.box(30, 108, 260, 46, 8, g.c.surface, g.c.line);
      const logs = ["$ git push", "Building image...", "Starting server...", "Deployed"];
      const l = t < 1.4 ? 0 : t < 2.6 ? 1 : t < 4.4 ? 2 : 3;
      g.text(logs[l], 42, 122, { mono: true, size: 10, color: l === 3 ? g.c.signal : g.c.fg });
      g.box(42, 138, 236, 5, 2.5, g.c.soft); g.box(42, 138, 236 * clamp(t / 4.4), 5, 2.5, l === 3 ? g.c.signal : g.c.violet);
    },
  },
  Postman: {
    still: 5,
    draw(g, time) {
      const t = time % 7, press = t > 0.7 && t < 0.95;
      g.box(14, 16, 226, 28, 8, g.c.surface, g.c.line); g.text("GET", 26, 30.5, { weight: 750, color: g.c.signal, size: 10.5 }); g.text("/api/clinics/12/slots", 56, 30.5, { mono: true, size: 10 });
      g.box(248 + (press ? 1 : 0), 16 + (press ? 1 : 0), 58 - (press ? 2 : 0), 28 - (press ? 2 : 0), 8, g.grad(248, 0, 306, 0)); g.text("Send", 277, 30.5, { align: "center", weight: 650, color: "#fff" });
      g.box(14, 56, 170, 108, 8, g.c.surface, g.c.line);
      if (t > 1 && t < 1.8) { g.ctx.beginPath(); g.ctx.arc(99, 110, 11, time * 7, time * 7 + 4.2); g.ctx.strokeStyle = g.c.violet; g.ctx.lineWidth = 2.6; g.ctx.stroke(); }
      ["{", '  "date": "Fri",', '  "slots": [', '    "10:00", "11:30"', "  ]", "}"].forEach((s, i) => g.alpha(step(t, 1.8 + i * 0.13, 0.25), () => g.text(s, 24, 70 + i * 16, { mono: true, size: 9.5, color: i === 3 ? g.c.signal : i % 5 ? g.c.blue : g.c.violet })));
      ["Status is 200", "Has slots", "Under 200 ms"].forEach((s, i) => { const k = step(t, 2.9 + i * 0.5, 0.4); g.alpha(0.35 + k * 0.65, () => { g.check(202, 78 + i * 32, 5, g.c.signal, k); g.text(s, 214, 78 + i * 32, { size: 10.5 }); }); });
    },
  },
  "Android Studio": {
    still: 4.6,
    draw(g, time) {
      const t = time % 7, b = clamp((t - 0.3) / 2), up = step(t, 2.6, 0.6);
      g.box(14, 20, 178, 46, 8, g.c.surface, g.c.line); g.text(b < 1 ? "Building debug APK" : "Installed on device", 26, 35); g.box(26, 50, 154, 5, 2.5, g.c.soft); g.box(26, 50, 154 * b, 5, 2.5, g.c.signal);
      g.box(14, 78, 178, 84, 8, g.c.surface, g.c.line); g.text("CPU", 26, 92, { size: 10, color: g.c.muted });
      const pts: number[] = []; for (let i = 0; i <= 40; i++) { const a = up * (Math.abs(Math.sin(i * 0.5 - time * 3)) * 20 + Math.abs(Math.sin(i * 0.23 - time * 2)) * 20); pts.push(24 + i * 4, 152 - a); }
      g.line(pts, g.c.violet, 2);
      g.phone(222, 14, 74, 150);
      g.alpha(1 - up, () => { g.ctx.beginPath(); g.ctx.arc(259, 92, 16, Math.PI, 0); g.ctx.fillStyle = g.c.signal; g.ctx.fill(); g.line([248, 80, 243, 72], g.c.signal, 2); g.line([270, 80, 275, 72], g.c.signal, 2); });
      g.alpha(up, () => { g.box(229, 28, 60, 26, 6, g.grad(229, 0, 289, 0)); for (let i = 0; i < 4; i++) g.box(229, 60 + i * 22, 60, 17, 5, g.c.soft); });
    },
  },
  Xcode: {
    still: 5.4,
    draw(g, time) {
      const t = time % 7.5;
      ["Build", "Sign", "Archive"].forEach((n, i) => { const k = clamp((t - 0.3 - i * 1.3) / 1.1), y = 26 + i * 46; g.box(16, y, 160, 36, 8, g.c.surface, k >= 1 ? g.c.signal : g.c.line, 1.4); g.text(n, 46, y + 18.5, { weight: 600 }); g.ctx.beginPath(); g.ctx.arc(31, y + 18, 7, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); g.ctx.strokeStyle = k >= 1 ? g.c.signal : g.c.violet; g.ctx.lineWidth = 2.6; g.ctx.stroke(); g.check(160, y + 18, 5, g.c.signal, (k - 0.98) * 50); });
      g.box(222, 14, 74, 150, 15, g.c.surface, g.c.muted, 2); g.box(246, 20, 26, 7, 3.5, g.c.muted);
      const k = step(t, 4.3, 0.7);
      for (let i = 0; i < 12; i++) { const x = 232 + (i % 3) * 20, y = 38 + Math.floor(i / 3) * 24, me = i === 7, s = me ? 14 * (k + Math.sin(k * Math.PI) * 0.4) : 14; g.box(x + 7 - s / 2, y + 7 - s / 2, s, s, 4, me ? g.grad(x, y, x + 14, y + 14) : g.c.soft); }
      g.box(230, 138, 58, 18, 7, g.c.soft);
    },
  },
  Python: {
    still: 4,
    draw(g, time) {
      const t = time % 7, words = ["build", "test", "ship"], i = Math.min(2, Math.floor(t / 1.7)), ph = (t % 1.7) / 1.7;
      g.box(14, 20, 176, 132, 9, g.c.surface, g.c.line);
      const row = t > 5.1 ? -1 : ph < 0.45 ? 1 : 2;
      if (row > 0) g.alpha(0.2, () => g.box(18, 33 + row * 28, 168, 24, 5, g.c.violet));
      g.text('steps = ["build", ...]', 26, 45, { mono: true, size: 10.5 }); g.text("for step in steps:", 26, 73, { mono: true, size: 10.5, color: g.c.violet }); g.line([32, 86, 32, 116], g.c.line); g.text("print(step)", 46, 101, { mono: true, size: 10.5, color: g.c.blue });
      g.text(row > 0 ? `step = "${words[i]}"` : "done", 26, 136, { mono: true, size: 10, color: g.c.signal });
      g.box(204, 20, 102, 132, 9, g.c.soft); words.forEach((w, j) => g.alpha(step(t, j * 1.7 + 0.9, 0.3), () => g.text(w, 218, 44 + j * 24, { mono: true, size: 12 })));
      if (Math.sin(time * 6) > 0) g.box(218, 40 + Math.min(3, Math.floor((t + 0.8) / 1.7)) * 24 - 2, 7, 12, 1, g.c.signal);
    },
  },
  Dart: {
    still: 2.4,
    draw(g, time) {
      g.text("Stream<int>", 60, 26, { align: "center", mono: true, size: 10.5, color: g.c.violet }); g.text("await for", 260, 26, { align: "center", mono: true, size: 10.5, color: g.c.violet });
      g.box(20, 66, 280, 40, 20, g.c.soft);
      for (let i = 0; i < 4; i++) { const f = time * 0.3 + i / 4, p = f % 1, n = Math.floor(f) * 4 - i + 4, x = lerp(20, 300, p), past = p > 0.56; g.alpha(clamp(p * 8) * clamp((1 - p) * 8), () => { g.box(x - 15, 71, 30, 30, past ? 15 : 8, past ? g.c.signal : g.grad(x - 15, 70, x + 15, 100)); g.text(`${past ? (n % 9) * 2 : n % 9}`, x, 86.5, { align: "center", weight: 700, size: 12, color: past ? g.c.onSignal : "#fff" }); }); }
      g.box(152, 52, 50, 68, 9, g.c.surface, g.c.violet, 2); g.text("x * 2", 177, 86.5, { align: "center", mono: true, size: 11 });
      g.text(".map((x) => x * 2)", 177, 142, { align: "center", mono: true, size: 10.5, color: g.c.muted });
    },
  },
  JavaScript: {
    still: 1.6,
    draw(g, time) {
      const t = time % 3, k = step(t, 0.7, 0.9), done = step(t, 2.3, 0.4), n = Math.floor(time / 3), names = ["click", "timer", "fetch", "scroll"];
      g.text("Call stack", 70, 20, { align: "center", color: g.c.muted, size: 10 }); g.line([26, 34, 26, 110, 114, 110, 114, 34], g.c.muted, 1.8);
      g.text("Queue", 214, 164, { align: "center", color: g.c.muted, size: 10 }); g.box(124, 122, 184, 32, 8, null, g.c.line, 1.4);
      for (let i = 0; i < 4; i++) { let x = 130 + i * 58 - k * 58, y = 127; if (i === 0) { x = lerp(130, 38, k); y = lerp(127, 84, k) - Math.sin(k * Math.PI) * 50; } else if (x > 252) continue; g.alpha(i === 0 ? 1 - done : clamp((262 - x) / 14), () => { g.box(x, y, i === 0 ? lerp(52, 64, k) : 52, 22, 6, i === 0 ? g.grad(x, 0, x + 60, 0) : g.c.soft); g.text(names[(n + i) % 4], x + (i === 0 ? lerp(26, 32, k) : 26), y + 11.5, { align: "center", size: 10.5, weight: 600, color: i === 0 ? "#fff" : g.c.fg }); }); }
      g.ctx.beginPath(); g.ctx.arc(214, 66, 27, time * 2.4, time * 2.4 + 4.6); g.ctx.strokeStyle = g.c.signal; g.ctx.lineWidth = 3; g.ctx.stroke(); g.dot(214 + Math.cos(time * 2.4 + 4.6) * 27, 66 + Math.sin(time * 2.4 + 4.6) * 27, 5, g.c.signal); g.text("loop", 214, 66.5, { align: "center", size: 10.5 });
    },
  },
  HTML: {
    still: 4,
    draw(g, time) {
      const t = time % 7, fade = 1 - step(t, 6.4, 0.5);
      const els: [string, number, number, number, number][] = [["body", 14, 10, 292, 160], ["header", 26, 32, 268, 28], ["main", 26, 68, 176, 90], ["aside", 210, 68, 84, 90], ["h1", 38, 90, 152, 24], ["p", 38, 122, 152, 24]];
      els.forEach(([n, x, y, w, h], i) => { const k = step(t, 0.2 + i * 0.6, 0.6); g.alpha(k * fade, () => { const s = lerp(0.9, 1, k), leaf = i > 3; g.box(x + (w * (1 - s)) / 2, y + (h * (1 - s)) / 2, w * s, h * s, 7, leaf ? g.c.soft : null, [g.c.muted, g.c.blue, g.c.violet, g.c.signal, g.c.violet, g.c.violet][i], 1.5); g.text(`<${n}>`, x + 9, y + (h > 40 ? 12 : h / 2 + 0.5), { mono: true, size: 10, color: [g.c.muted, g.c.blue, g.c.violet, g.c.signal, g.c.fg, g.c.fg][i] }); }); });
    },
  },
  CSS: {
    still: 0.5,
    draw(g, time) {
      const L: { name: string; b: number[][] }[] = [
        { name: "display: flex", b: [0, 1, 2, 3].map((i) => [24 + i * 70, 62, 60, 60]) },
        { name: "flex-direction: column", b: [0, 1, 2, 3].map((i) => [60, 38 + i * 32, 200, 25]) },
        { name: "display: grid", b: [[24, 38, 132, 56], [164, 38, 132, 56], [24, 102, 132, 56], [164, 102, 132, 56]] },
        { name: "grid-area", b: [[24, 38, 180, 120], [212, 38, 84, 34], [212, 80, 84, 34], [212, 122, 84, 36]] },
      ];
      const s = time / 2.2, a = L[Math.floor(s) % 4], b = L[(Math.floor(s) + 1) % 4], k = ease(clamp((s % 1) * 2.6 - 1.5));
      g.text((k > 0.5 ? b : a).name, 160, 18, { align: "center", mono: true, size: 11, color: g.c.violet });
      a.b.forEach((r, i) => { const [x, y, w, h] = r.map((v, j) => lerp(v, b.b[i][j], k)); g.box(x, y, w, h, 9, i === 0 ? g.grad(x, y, x + w, y + h) : g.c.surface, i === 0 ? null : [g.c.blue, g.c.violet, g.c.signal][i - 1], 1.6); });
    },
  },
  Flutter: {
    still: 5,
    draw(g, time) {
      const t = time % 8, nodes: [string, number, number, number][] = [["Scaffold", 96, 24, -1], ["AppBar", 48, 68, 0], ["Column", 144, 68, 0], ["Card", 96, 114, 2], ["Button", 182, 114, 2]];
      const k = (i: number) => step(t, 0.3 + i * 0.8, 0.5) * (1 - step(t, 7.4, 0.5));
      nodes.forEach(([, x, y, p], i) => { if (p >= 0) g.alpha(k(i), () => g.line([nodes[p][1], nodes[p][2] + 12, x, y - 12], g.c.violet, 1.5)); });
      nodes.forEach(([n, x, y], i) => g.alpha(k(i), () => g.pill(n, x, y, 66, clamp(1 - Math.abs(t - 0.7 - i * 0.8) * 1.6))));
      g.text("Widget tree", 108, 158, { align: "center", color: g.c.muted, size: 10 });
      g.alpha(0.3 + 0.7 * k(0), () => g.phone(230, 14, 74, 150));
      g.alpha(k(1), () => g.box(236, 26, 62, 20, 5, g.grad(236, 0, 298, 0))); g.alpha(k(2), () => g.box(236, 50, 62, 106, 5, null, g.c.line));
      g.alpha(k(3), () => { g.box(241, 56, 52, 56, 6, g.c.soft); g.box(247, 62, 40, 24, 4, g.c.blue); g.box(247, 92, 32, 4, 2, g.c.muted); g.box(247, 100, 22, 4, 2, g.c.muted); }); g.alpha(k(4), () => g.box(241, 126, 52, 20, 10, g.c.signal));
    },
  },
};
