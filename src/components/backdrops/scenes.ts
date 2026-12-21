/**
 * Page backgrounds. Each scene is built once per size, then draws a frame.
 * Everything is drawn at full strength: the canvas itself is faded in CSS
 * (--backdrop), which caps contrast so text on top always stays readable.
 */
export type Frame = {
  t: number;
  /** Pointer position, or far off screen when there is no mouse. */
  px: number;
  py: number;
  scroll: number;
  blue: string;
  violet: string;
  signal: string;
};
type Ctx = CanvasRenderingContext2D;
export type Scene = (w: number, h: number) => (c: Ctx, f: Frame) => void;

const TAU = Math.PI * 2;
const mono = "ui-monospace, Consolas, monospace";
const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const mod = (a: number, b: number) => ((a % b) + b) % b;
const range = (n: number) => Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => i);
const tint = (f: Frame, n: number) => [f.blue, f.violet, f.signal][Math.floor(n * 2.99)];
const dot = (c: Ctx, x: number, y: number, r: number, color: string) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = color; c.fill(); };
const ring = (c: Ctx, x: number, y: number, r: number, color: string) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.strokeStyle = color; c.stroke(); };

/** Home: Python and Dart symbols drift upward and step aside for the cursor. */
const symbols: Scene = (w, h) => {
  const glyphs = ["{ }", "=>", "( )", "def", "await", "[ ]", "</>", "async", "0", "1", "tool()", "::", "&&", "return", "Widget", "setState", "@app.post", "yield", "??", "import", "class", "#"];
  const items = range((w * h) / 21000).map((i) => ({ x: rnd(i) * w, y: rnd(i + 90) * h, z: 0.35 + rnd(i + 200) * 0.65, s: glyphs[Math.floor(rnd(i + 300) * glyphs.length)], hue: rnd(i + 400) }));
  return (c, f) => {
    c.textAlign = "center";
    for (const o of items) {
      const y = mod(o.y - f.t * 16 * o.z - f.scroll * 0.12 * o.z, h + 60) - 30;
      const x = o.x + Math.sin(f.t * 0.4 + o.hue * 9) * 14;
      const dx = x - f.px, dy = y - f.py, d = Math.hypot(dx, dy) || 1, push = Math.max(0, 1 - d / 170) * 46;
      // Quieter where the hero text sits.
      const hush = w > 800 && x > w * 0.06 && x < w * 0.5 ? 0.4 : 1;
      c.globalAlpha = (0.25 + o.z * 0.75) * hush;
      c.font = `600 ${Math.round(11 + o.z * 13)}px ${mono}`;
      c.fillStyle = tint(f, o.hue);
      c.fillText(o.s, x + (dx / d) * push, y + (dy / d) * push);
    }
  };
};

/** About: a neural network, with signals passing from layer to layer. */
const network: Scene = (w, h) => {
  const cols = w > 800 ? 7 : 4;
  const nodes = range(cols).map((l) => { const n = 4 + Math.floor(rnd(l + 3) * 4); return range(n).map((i) => [((l + 0.5) / cols) * w + (rnd(l * 9 + i) - 0.5) * 40, ((i + 0.5) / n) * h + (rnd(l * 5 + i + 70) - 0.5) * 50]); });
  const edges = new Path2D();
  nodes.slice(1).forEach((layer, l) => layer.forEach(([x, y]) => nodes[l].forEach(([a, b]) => { edges.moveTo(a, b); edges.lineTo(x, y); })));
  return (c, f) => {
    c.globalAlpha = 0.22; c.lineWidth = 1; c.strokeStyle = f.blue; c.stroke(edges);
    const glow = new Map<string, number>();
    for (const p of range(cols * 2)) {
      const at = f.t * 0.75 + p * 1.7, run = Math.floor(at / (cols - 1)), pos = mod(at, cols - 1), l = Math.floor(pos), k = pos - l;
      const pick = (layer: number) => Math.floor(rnd(p * 31 + run * 17 + layer * 7) * nodes[layer].length);
      const i = pick(l), j = pick(l + 1), [ax, ay] = nodes[l][i], [bx, by] = nodes[l + 1][j];
      c.globalAlpha = 0.9; c.lineWidth = 2; c.strokeStyle = tint(f, rnd(p));
      const from = Math.max(0, k - 0.3);
      c.beginPath(); c.moveTo(ax + (bx - ax) * from, ay + (by - ay) * from); c.lineTo(ax + (bx - ax) * k, ay + (by - ay) * k); c.stroke();
      glow.set(`${l},${i}`, Math.max(glow.get(`${l},${i}`) ?? 0, 1 - k)); glow.set(`${l + 1},${j}`, Math.max(glow.get(`${l + 1},${j}`) ?? 0, k));
    }
    nodes.forEach((layer, l) => layer.forEach(([x, y], i) => {
      const g = Math.max(glow.get(`${l},${i}`) ?? 0, 1 - Math.hypot(x - f.px, y - f.py) / 200);
      c.globalAlpha = 0.45 + g * 0.55; dot(c, x, y, 4 + g * 5, g > 0.05 ? f.violet : f.blue);
    }));
  };
};

/** Projects: circuit traces carrying packets between pads. */
const circuit: Scene = (w, h) => {
  const g = 48, dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [1, -1], [1, 0]];
  const traces = range((w * h) / 42000).map((i) => {
    const pts = [[Math.round((rnd(i) * w) / g) * g, Math.round((rnd(i + 50) * h) / g) * g]];
    for (const s of range(3 + rnd(i + 9) * 4)) { const [x, y] = pts[s], [dx, dy] = dirs[Math.floor(rnd(i * 13 + s) * dirs.length)], n = 1 + Math.floor(rnd(i * 7 + s) * 3); pts.push([x + dx * g * n, y + dy * g * n]); }
    const lens = pts.slice(1).map((p, k) => Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]));
    return { pts, lens, total: lens.reduce((a, b) => a + b, 0) };
  });
  const path = new Path2D();
  traces.forEach(({ pts }) => pts.forEach(([x, y], k) => (k ? path.lineTo(x, y) : path.moveTo(x, y))));
  return (c, f) => {
    c.lineWidth = 1.5; c.lineJoin = "round"; c.globalAlpha = 0.45; c.strokeStyle = f.blue; c.stroke(path);
    traces.forEach(({ pts, lens, total }, i) => {
      c.globalAlpha = 0.7; c.lineWidth = 2;
      ring(c, pts[0][0], pts[0][1], 5, f.blue); ring(c, pts[pts.length - 1][0], pts[pts.length - 1][1], 5, f.violet);
      const start = mod(f.t * (70 + rnd(i) * 60) + rnd(i + 2) * 900, total + 260);
      for (const tail of range(7)) {
        let d = start - tail * 7, k = 0;
        if (d < 0 || d > total) continue;
        while (k < lens.length - 1 && d > lens[k]) d -= lens[k++];
        const m = d / lens[k];
        c.globalAlpha = 1 - tail / 7;
        dot(c, pts[k][0] + (pts[k + 1][0] - pts[k][0]) * m, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * m, 3.6 - tail * 0.35, tint(f, rnd(i + 5)));
      }
    });
  };
};

/** Experience: a git graph that moves as you scroll through the history. */
const git: Scene = (w, h) => {
  const row = 84, lanes = (w > 800 ? [0.05, 0.13, 0.79, 0.87, 0.95] : [0.08, 0.5, 0.92]).map((x) => x * w);
  return (c, f) => {
    const off = f.t * 14 + f.scroll * 0.35, first = Math.floor(off / row) - 1;
    c.lineWidth = 2; c.textAlign = "left"; c.font = `500 12px ${mono}`;
    lanes.forEach((x, i) => {
      const color = tint(f, ((i * 2) % 5) / 5);
      c.globalAlpha = 0.45; c.strokeStyle = color; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      for (const k of range(h / row + 4)) {
        const r = first + k, y = r * row - off;
        // Never branch across the middle, where the text is.
        if (i < lanes.length - 1 && lanes[i + 1] - x < w * 0.5 && rnd(r * 13 + i) > 0.62) {
          const to = lanes[i + 1]; c.globalAlpha = 0.55;
          c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x, y + row * 0.7, to, y + row * 0.3, to, y + row); c.stroke();
        }
        if (rnd(r * 7 + i) < 0.42) continue;
        const near = Math.max(0, 1 - Math.hypot(x - f.px, y - f.py) / 160);
        c.globalAlpha = 1; dot(c, x, y, 5.5 + near * 4, color);
        if (w > 800) c.globalAlpha = 0.75; else continue;
        c.fillText(Math.floor(rnd(r * 3 + i) * 0xfffffff).toString(16).padStart(7, "0"), x + 14, y + 4);
      }
    });
  };
};

/** Education: a matrix of bits, with a row and a column being multiplied. */
const matrix: Scene = (w, h) => {
  const s = w > 800 ? 46 : 40, cols = Math.ceil(w / s), rows = Math.ceil(h / s);
  return (c, f) => {
    c.textAlign = "center"; c.font = `600 15px ${mono}`;
    const hx = mod(f.t * 2.2, cols + 6) - 3, hy = mod(f.t * 1.3 + 4, rows + 6) - 3;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const n = y * cols + x, flip = Math.floor(f.t * 0.5 + rnd(n) * 9);
      const band = Math.max(1 - Math.abs(x - hx) / 1.6, 1 - Math.abs(y - hy) / 1.3, 1 - Math.hypot((x + 0.5) * s - f.px, (y + 0.5) * s - f.py) / 150, 0);
      c.globalAlpha = 0.24 + band * 0.76;
      c.fillStyle = band > 0.75 ? f.signal : band > 0.1 ? f.violet : f.blue;
      c.fillText(rnd(n + flip * 31) > 0.5 ? "1" : "0", (x + 0.5) * s, (y + 0.62) * s);
    }
  };
};

/** Contact: messages travelling along live signal waves. */
const signal: Scene = (w, h) => {
  const waves = range(6).map((i) => ({ y: h * (0.14 + i * 0.145), a: 22 + rnd(i) * 34, k: 0.004 + rnd(i + 5) * 0.005, v: (i % 2 ? -1 : 1) * (0.5 + rnd(i + 9) * 0.5), hue: rnd(i + 20) }));
  return (c, f) => {
    for (const [i, o] of waves.entries()) {
      const at = (x: number) => o.y + Math.sin(x * o.k + f.t * o.v) * o.a * (1 + Math.max(0, 1 - Math.abs(x - f.px) / 260) * Math.max(0, 1 - Math.abs(o.y - f.py) / 200)) + Math.sin(x * o.k * 2.7 - f.t) * 7;
      c.strokeStyle = tint(f, o.hue); c.lineWidth = 1.8; c.globalAlpha = 0.6; c.beginPath();
      for (let x = -10; x <= w + 14; x += 14) c.lineTo(x, at(x));
      c.stroke();
      for (const p of range(3)) {
        const run = mod(f.t * 95 * Math.abs(o.v) + p * (w / 2.6) + i * 190, w + 80) - 40, x = o.v > 0 ? run : w - run, y = at(x);
        c.globalAlpha = 1; c.fillStyle = tint(f, o.hue); c.beginPath(); c.roundRect(x - 13, y - 9, 26, 18, 6); c.fill();
        c.globalAlpha = 0.5; ring(c, x, y, 16 + mod(f.t * 22 + p * 9, 20), tint(f, o.hue));
      }
    }
  };
};

/** AI Receptionist: a stream of tokens, with attention arcs picking out the ones that matter. */
const tokens: Scene = (w, h) => {
  const rows = range(h / 78 + 1).map((r) => { let x = 0; const list = range(26).map((i) => { const bw = 34 + rnd(r * 40 + i) * 88, o = { x, w: bw }; x += bw + 14; return o; }); return { list, total: x, y: 46 + r * 78, v: (r % 2 ? -1 : 1) * (9 + rnd(r) * 13) }; });
  return (c, f) => rows.forEach((o, r) => {
    const beat = Math.floor(f.t / 2.4 + r * 0.6), k = mod(f.t / 2.4 + r * 0.6, 1), color = tint(f, rnd(r + 4));
    const place = (i: number) => mod(o.list[i].x + f.t * o.v, o.total) - 130;
    const a = Math.floor(rnd(beat * 5 + r) * 26), b = Math.floor(rnd(beat * 11 + r) * 26);
    o.list.forEach((q, i) => {
      const x = place(i); if (x > w) return;
      const hot = i === a || i === b;
      c.globalAlpha = hot ? 0.35 + Math.sin(k * Math.PI) * 0.65 : 0.35; c.fillStyle = c.strokeStyle = hot ? color : f.blue; c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(x, o.y, q.w, 22, 7); if (hot) c.fill(); else c.stroke();
    });
    const x1 = place(a) + o.list[a].w / 2, x2 = place(b) + o.list[b].w / 2;
    if (Math.abs(x1 - x2) > 700) return;
    c.globalAlpha = Math.sin(k * Math.PI) * 0.9; c.strokeStyle = color; c.beginPath(); c.moveTo(x1, o.y); c.quadraticCurveTo((x1 + x2) / 2, o.y - 58, x2, o.y); c.stroke();
  });
};

/** Songzy: an equaliser and a spinning record. */
const equalizer: Scene = (w, h) => {
  const n = Math.floor(w / 20);
  return (c, f) => {
    const fill = c.createLinearGradient(0, h, 0, h * 0.45); fill.addColorStop(0, f.blue); fill.addColorStop(1, f.violet);
    c.fillStyle = fill; c.globalAlpha = 0.85;
    for (const i of range(n)) {
      const x = i * 20 + 4, near = Math.max(0, 1 - Math.abs(x - f.px) / 180);
      const v = Math.abs(Math.sin(f.t * 2.1 + i * 0.7) * 0.5 + Math.sin(f.t * 3.3 + i * 0.31) * 0.35 + Math.sin(f.t * 1.2 + i * 0.12) * 0.4), bar = 12 + v * h * 0.26 + near * 90;
      c.beginPath(); c.roundRect(x, h - bar, 11, bar + 10, 5); c.fill();
    }
    const cx = w * 0.86, cy = h * 0.3, R = Math.min(w, h) * 0.34; c.lineWidth = 1.5;
    for (const i of range(9)) { c.globalAlpha = 0.5; c.strokeStyle = i % 3 ? f.blue : f.violet; c.beginPath(); c.arc(cx, cy, R * (0.22 + i * 0.095), f.t * (0.5 + i * 0.05) + i, f.t * (0.5 + i * 0.05) + i + 5.2); c.stroke(); }
    dot(c, cx, cy, R * 0.09, f.signal);
  };
};

/** Process Pulse: a street map with on-site check-ins pinging. */
const map: Scene = (w, h) => {
  const roads = new Path2D();
  for (const i of range(w / 120 + 1)) { const x = i * 120 + rnd(i) * 60; roads.moveTo(x, 0); roads.lineTo(x + (rnd(i + 8) - 0.5) * 130, h); }
  for (const i of range(h / 110 + 1)) { const y = i * 110 + rnd(i + 30) * 50; roads.moveTo(0, y); roads.lineTo(w, y + (rnd(i + 40) - 0.5) * 130); }
  const pins = range((w * h) / 95000 + 3).map((i) => [w * (0.05 + rnd(i + 60) * 0.9), h * (0.08 + rnd(i + 70) * 0.84)]);
  return (c, f) => {
    c.globalAlpha = 0.35; c.lineWidth = 1.5; c.strokeStyle = f.blue; c.stroke(roads);
    c.globalAlpha = 0.6; c.setLineDash([4, 9]); c.lineDashOffset = -f.t * 22; c.strokeStyle = f.violet; c.beginPath(); pins.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); c.setLineDash([]);
    pins.forEach(([x, y], i) => {
      const color = tint(f, rnd(i + 80));
      for (const k of [0, 0.5]) { const p = mod(f.t * 0.45 + rnd(i) + k, 1); c.globalAlpha = 1 - p; ring(c, x, y, p * 62, color); }
      c.globalAlpha = 1; c.beginPath(); c.arc(x, y - 12, 8, Math.PI * 0.85, Math.PI * 0.15); c.lineTo(x, y + 4); c.closePath(); c.fillStyle = color; c.fill();
    });
  };
};

/** Job24: job listings joined by links, with a tap landing on one at a time. */
const links: Scene = (w, h) => {
  const cards = range((w * h) / 70000 + 3).map((i) => ({ x: w * (0.03 + rnd(i) * 0.88), y: h * (0.05 + rnd(i + 33) * 0.86), p: rnd(i + 7) * TAU }));
  return (c, f) => {
    const at = cards.map((o) => [o.x + Math.sin(f.t * 0.35 + o.p) * 16, o.y + Math.cos(f.t * 0.3 + o.p) * 14]);
    const step = f.t * 0.6, from = Math.floor(step) % at.length, to = (from + 1) % at.length, k = Math.min(1, (step % 1) * 1.4);
    c.lineWidth = 1.5; c.setLineDash([3, 8]); c.lineDashOffset = -f.t * 16; c.globalAlpha = 0.5; c.strokeStyle = f.blue;
    at.forEach(([x, y], i) => { const [a, b] = at[(i + 1) % at.length]; c.beginPath(); c.moveTo(x + 46, y + 28); c.lineTo(a + 46, b + 28); c.stroke(); });
    c.setLineDash([]);
    at.forEach(([x, y], i) => {
      const hot = i === to && k === 1; c.globalAlpha = hot ? 1 : 0.6; c.strokeStyle = c.fillStyle = hot ? f.signal : tint(f, rnd(i + 3) * 0.6);
      c.beginPath(); c.roundRect(x, y, 92, 56, 10); c.stroke();
      c.beginPath(); c.roundRect(x + 10, y + 11, 15, 15, 4); c.roundRect(x + 33, y + 12, 44, 5, 2); c.roundRect(x + 33, y + 22, 28, 4, 2); c.roundRect(x + 10, y + 38, 38, 8, 4); c.fill();
    });
    c.globalAlpha = 1; dot(c, at[from][0] + 46 + (at[to][0] - at[from][0]) * k, at[from][1] + 28 + (at[to][1] - at[from][1]) * k, 6, f.signal);
  };
};

/** 404: code rain. */
const rain: Scene = (w, h) => {
  const s = 22, chars = "01{}<>[]();=+*/&|!?#$404".split("");
  const cols = range(w / s + 1).map((i) => ({ v: 60 + rnd(i) * 110, o: rnd(i + 40) * h * 2, n: 6 + Math.floor(rnd(i + 80) * 12) }));
  return (c, f) => {
    c.font = `600 16px ${mono}`; c.textAlign = "center";
    cols.forEach((o, i) => {
      const head = mod(o.o + f.t * o.v, h + o.n * s + 60);
      for (const k of range(o.n)) { const row = Math.floor(head / s) - k; c.globalAlpha = 1 - k / o.n; c.fillStyle = k ? tint(f, rnd(i) * 0.6) : f.signal; c.fillText(chars[Math.floor(rnd(row * 7 + i * 3) * chars.length)], i * s + 11, row * s); }
    });
  };
};

export const scenes = { symbols, network, circuit, git, matrix, signal, tokens, equalizer, map, links, rain };
export type SceneName = keyof typeof scenes;
