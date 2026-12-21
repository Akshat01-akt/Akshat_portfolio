/** Shared geometry for the hero: the same particles form a network or a phone. */
export type Vec3 = [number, number, number];

function prng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYERS = [5, 9, 13, 9, 5];

/** Layers of nodes arranged as discs, wired to the next layer. */
export function buildNetwork() {
  const rand = prng(7);
  const layers: Vec3[][] = LAYERS.map((count, l) => {
    const x = (l - 2) * 0.92, radius = 0.62 + count * 0.072;
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2 + l * 0.7, r = radius * (i % 3 === 0 && count > 6 ? 0.45 : 1);
      return [x + (rand() - 0.5) * 0.16, Math.cos(a) * r, Math.sin(a) * r] as Vec3;
    });
  });
  const edges: [Vec3, Vec3][] = [];
  for (let l = 0; l < layers.length - 1; l++)
    for (const a of layers[l]) {
      const near = [...layers[l + 1]].sort((p, q) => Math.hypot(p[1] - a[1], p[2] - a[2]) - Math.hypot(q[1] - a[1], q[2] - a[2]));
      near.slice(0, 4).forEach((b) => edges.push([a, b]));
    }
  return { nodes: layers.flat(), edges };
}

const PW = 1.62, PH = 3.3, R = 0.26;

/** Point at 0..1 along the rounded outline of the phone. */
export function phoneOutline(t: number): [number, number] {
  const w = PW - 2 * R, h = PH - 2 * R, arc = (Math.PI / 2) * R;
  let d = ((t % 1) + 1) % 1 * (2 * (w + h) + 4 * arc);
  const X = PW / 2, Y = PH / 2;
  const corner = (cx: number, cy: number, from: number): [number, number] => [cx + Math.cos(from - d / R) * R, cy + Math.sin(from - d / R) * R];
  if (d < w) return [-w / 2 + d, Y];
  if ((d -= w) < arc) return corner(X - R, Y - R, Math.PI / 2);
  if ((d -= arc) < h) return [X, h / 2 - d];
  if ((d -= h) < arc) return corner(X - R, -Y + R, 0);
  if ((d -= arc) < w) return [w / 2 - d, -Y];
  if ((d -= w) < arc) return corner(-X + R, -Y + R, -Math.PI / 2);
  if ((d -= arc) < h) return [-X, -h / 2 + d];
  d -= h;
  return corner(-X + R, Y - R, Math.PI);
}

/** Interface blocks inside the phone: x, y (centre), width, height, share of points, tint. */
const UI: [number, number, number, number, number, number][] = [
  [0, 1.2, 1.3, 0.34, 0.24, 0], [0, 0.52, 1.3, 0.62, 0.3, 0.9], [-0.35, -0.18, 0.6, 0.5, 0.14, 0.35],
  [0.35, -0.18, 0.6, 0.5, 0.14, 0.6], [0, -0.78, 1.3, 0.3, 0.1, 0.2], [0.42, -1.26, 0.3, 0.3, 0.08, 2],
];

export function buildParticles(count: number) {
  const rand = prng(21);
  const { nodes, edges } = buildNetwork();
  const gauss = () => (rand() + rand() + rand() - 1.5) * 0.9;
  const net = new Float32Array(count * 3), phone = new Float32Array(count * 3);
  const seed = new Float32Array(count), tint = new Float32Array(count);
  const thresholds = UI.map((_, i) => UI.slice(0, i + 1).reduce((s, b) => s + b[4], 0));

  for (let i = 0; i < count; i++) {
    const dust = i % 9 === 0;
    let n: Vec3;
    if (dust) n = [(rand() - 0.5) * 5.4, (rand() - 0.5) * 4.2, (rand() - 0.5) * 3];
    else if (i % 3) {
      const c = nodes[i % nodes.length];
      n = [c[0] + gauss() * 0.055, c[1] + gauss() * 0.055, c[2] + gauss() * 0.055];
    } else {
      const [a, b] = edges[Math.floor(rand() * edges.length)], k = rand();
      n = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    }
    let p: Vec3, t = rand();
    if (dust) p = [n[0] * 1.05, n[1], n[2]];
    else if (i % 5 < 2) {
      const [x, y] = phoneOutline(rand());
      p = [x, y, (rand() - 0.5) * 0.2];
      t = (y + 1.65) / 3.3;
    } else {
      const pick = rand(), b = UI[Math.max(0, thresholds.findIndex((s) => pick <= s))];
      // Snap to a grid so blocks read as clean interface shapes.
      const snap = (v: number) => Math.round(v / 0.05) * 0.05;
      p = b[5] === 2
        ? (() => { const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.17; return [b[0] + Math.cos(a) * r, b[1] + Math.sin(a) * r, 0.16] as Vec3; })()
        : [b[0] + snap((rand() - 0.5) * b[2]), b[1] + snap((rand() - 0.5) * b[3]), 0.1];
      t = b[5];
    }
    net.set(n, i * 3);
    phone.set(p, i * 3);
    seed[i] = rand();
    tint[i] = t;
  }
  return { net, phone, seed, tint };
}
