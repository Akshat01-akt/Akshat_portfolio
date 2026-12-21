/** Every demo draws into a 320 x 180 logical space, scaled to its card. */
export const W = 320;
export const H = 180;

export type Palette = {
  fg: string; muted: string; blue: string; violet: string; signal: string;
  bad: string; surface: string; line: string; soft: string; font: string;
  /** Gradient fill stops, dark enough for white text. */
  gradA: string; gradB: string;
  /** Text colour on a signal-coloured fill. */
  onSignal: string;
};

export type Demo = {
  draw: (g: G, t: number) => void;
  /** Moment shown when the visitor prefers reduced motion. */
  still: number;
};

type Fill = string | CanvasGradient;

export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
/** Eased progress of a step starting at `at` and lasting `d` seconds. */
export const step = (t: number, at: number, d = 0.6) => ease((t - at) / d);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Stable pseudo-random number in 0..1. */
export const rnd = (n: number) => {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};

type TextOpts = { size?: number; color?: string; align?: CanvasTextAlign; weight?: number; mono?: boolean };

export class G {
  constructor(public ctx: CanvasRenderingContext2D, public c: Palette) {}

  box(x: number, y: number, w: number, h: number, r: number, fill?: Fill | null, stroke?: string | null, lw = 1.2) {
    if (w <= 0 || h <= 0) return;
    const { ctx } = this;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  dot(x: number, y: number, r: number, color: string) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ring(x: number, y: number, r: number, color: string, lw = 1.2) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  line(pts: number[], color: string, lw = 1.4, dash: number[] = []) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  curve(x1: number, y1: number, cx: number, cy: number, x2: number, y2: number, color: string, lw = 1.4) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  text(s: string, x: number, y: number, o: TextOpts = {}) {
    const { ctx, c } = this;
    ctx.font = `${o.weight ?? 500} ${o.size ?? 11}px ${o.mono ? "ui-monospace, Consolas, monospace" : c.font}`;
    ctx.textAlign = o.align ?? "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = o.color ?? c.fg;
    ctx.fillText(s, x, y);
  }
  alpha(a: number, fn: () => void) {
    const { ctx } = this;
    if (a <= 0.003) return;
    const prev = ctx.globalAlpha;
    ctx.globalAlpha = prev * clamp(a);
    fn();
    ctx.globalAlpha = prev;
  }
  grad(x1: number, y1: number, x2: number, y2: number): CanvasGradient {
    const gr = this.ctx.createLinearGradient(x1, y1, x2, y2);
    gr.addColorStop(0, this.c.gradA);
    gr.addColorStop(1, this.c.gradB);
    return gr;
  }
  check(x: number, y: number, s: number, color: string, k = 1) {
    if (k <= 0) return;
    const a = clamp(k * 2.5), b = clamp((k - 0.4) / 0.6);
    const pts = [x - s, y, x - s + s * 0.7 * a, y + s * 0.7 * a];
    if (b > 0) pts.push(x - s * 0.3 + s * 1.4 * b, y + s * 0.7 - s * 1.5 * b);
    this.line(pts, color, 2);
  }
  cross(x: number, y: number, s: number, color: string) {
    this.line([x - s, y - s, x + s, y + s], color, 2);
    this.line([x + s, y - s, x - s, y + s], color, 2);
  }
  /** Labelled pill, centred on x,y. `on` fades the gradient in. */
  pill(s: string, x: number, y: number, w: number, on = 0, h = 24) {
    const { c } = this;
    this.box(x - w / 2, y - h / 2, w, h, 8, c.surface, c.line);
    this.alpha(on, () => this.box(x - w / 2, y - h / 2, w, h, 8, this.grad(x - w / 2, y, x + w / 2, y)));
    this.text(s, x, y + 0.5, { align: "center", weight: 600, color: on > 0.5 ? "#fff" : c.fg });
  }
  phone(x: number, y: number, w: number, h: number) {
    this.box(x, y, w, h, 10, this.c.surface, this.c.muted, 1.6);
    this.box(x + w / 2 - 8, y + 5, 16, 3, 2, this.c.line);
  }
}
