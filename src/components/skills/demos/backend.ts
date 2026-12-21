import { type Demo, clamp, ease, lerp, step } from "./engine";

export const backendDemos: Record<string, Demo> = {
  FastAPI: {
    still: 4.4,
    draw(g, time) {
      const t = time % 6, X = (s: number) => 66 + s * 46;
      // [start, work, wait, work] in seconds
      const reqs = [[0.2, 0.5, 1.8, 0.6], [0.7, 0.5, 1.1, 0.5], [1.2, 0.5, 2, 0.5], [1.7, 0.6, 0.8, 0.6]];
      reqs.forEach(([s, a, w, b], i) => {
        const y = 30 + i * 32, color = i % 2 ? g.c.violet : g.c.blue;
        g.text(`Req ${i + 1}`, 16, y, { color: g.c.muted, size: 10.5 });
        g.line([62, y, 306, y], g.c.line, 1);
        const work = (from: number, len: number) => g.box(X(from), y - 8, len * 46 * clamp((t - from) / len), 16, 5, color);
        work(s, a);
        const wait = clamp((t - s - a) / w);
        if (wait > 0) g.line([X(s + a) + 4, y, X(s + a) + 4 + (w * 46 - 8) * wait, y], g.c.fg, 2.4, [2, 5]);
        work(s + a + w, b);
        g.check(X(s + a + w + b) + 12, y, 5, g.c.signal, step(t, s + a + w + b, 0.3));
      });
      if (t < 5) g.line([X(t), 14, X(t), 142], g.c.signal);
      g.line([66, 161, 88, 161], g.c.fg, 2.4, [2, 5]);
      g.text("waiting on I/O, so others run", 98, 161, { size: 10.5, color: g.c.muted });
    },
  },
  "REST APIs": {
    still: 3.7,
    draw(g, time) {
      const n = Math.floor(time / 5) % 3, t = time % 5, bad = n === 2;
      const [req, code] = [["GET /jobs", "200 OK"], ["POST /apply", "201 Created"], ["GET /jobs/0", "404 Not Found"]][n];
      const go = step(t, 0.3, 1.1), back = step(t, 2, 1.1);
      g.line([76, 66, 244, 66], g.c.line, 1.4, [4, 5]);
      g.line([76, 112, 244, 112], g.c.line, 1.4, [4, 5]);
      g.phone(20, 34, 54, 110);
      g.alpha(step(t, 2.8, 0.4), () => {
        for (let i = 0; i < 3; i++) g.box(28, 58 + i * 22, 38, 15, 4, bad ? g.c.soft : g.grad(28, 0, 66, 0));
      });
      g.box(246, 40, 56, 98, 9, g.c.surface, go >= 1 && back <= 0 ? g.c.signal : g.c.line, 1.6);
      for (let i = 0; i < 3; i++) {
        g.box(255, 52 + i * 28, 38, 17, 4, g.c.soft);
        g.dot(286, 60.5 + i * 28, 2.4, Math.sin(time * 6 + i * 2) > 0 ? g.c.signal : g.c.line);
      }
      g.alpha(1 - step(t, 1.4, 0.3), () => {
        const x = lerp(118, 202, go);
        g.box(x - 42, 53, 84, 26, 8, g.grad(x - 42, 0, x + 42, 0));
        g.text(req, x, 66.5, { align: "center", mono: true, size: 10, color: "#fff" });
      });
      g.alpha(step(t, 2, 0.2) * (1 - step(t, 4.4, 0.4)), () => {
        const x = lerp(202, 118, back), col = bad ? g.c.bad : g.c.signal;
        g.box(x - 42, 99, 84, 26, 8, g.c.surface, col, 1.6);
        g.text(code, x, 112.5, { align: "center", size: 10.5, weight: 650, color: col });
      });
    },
  },
  WebSockets: {
    still: 1.4,
    draw(g, time) {
      g.box(84, 84, 152, 12, 6, g.c.soft);
      for (let i = 0; i < 3; i++) {
        g.dot(lerp(88, 232, (time * 0.42 + i / 3) % 1), 90, 4, g.c.blue);
        g.dot(lerp(232, 88, (time * 0.36 + i / 3 + 0.15) % 1), 90, 4, g.c.violet);
      }
      const n = Math.floor(time * 0.8), k = ease((time * 0.8) % 1);
      [22, 240].forEach((x, side) => {
        g.phone(x, 30, 58, 120);
        for (let i = 0; i < 4; i++) {
          const blue = (n + i) % 2 === 0, mine = blue === (side === 0), w = 22 + ((n + i) * 7) % 16;
          g.alpha(i === 3 ? k : 1, () => g.box(x + (mine ? 52 - w : 6), 46 + i * 24, w, 15, 6, blue ? g.c.blue : g.c.violet));
        }
      });
      g.text("one open connection", 160, 116, { align: "center", color: g.c.muted, size: 10.5 });
    },
  },
  SQLAlchemy: {
    still: 3,
    draw(g, time) {
      const t = time % 6, k = step(t, 1, 1) * (1 - step(t, 4.6, 0.9));
      g.text("Python object", 72, 18, { align: "center", color: g.c.muted, size: 10.5 });
      g.text("users table", 240, 18, { align: "center", color: g.c.muted, size: 10.5 });
      g.box(12, 32, 122, 112, 9, g.c.surface, g.c.line);
      ["User(", "  id=3,", '  name="Asha",', '  city="Pune"', ")"].forEach((s, i) =>
        g.text(s, 22, 48 + i * 20, { mono: true, size: 10.5, color: i % 4 ? g.c.blue : g.c.violet }));
      const cols = [180, 208, 262];
      g.box(170, 32, 138, 112, 9, g.c.surface, g.c.line);
      ["id", "name", "city"].forEach((s, i) => g.text(s, cols[i], 46, { color: g.c.muted, size: 10.5 }));
      g.line([170, 58, 308, 58], g.c.line);
      [["1", "Ravi", "Agra"], ["2", "Meera", "Delhi"]].forEach((r, j) => r.forEach((s, i) => g.text(s, cols[i], 73 + j * 22)));
      g.alpha(k, () => g.box(174, 107, 130, 24, 6, null, g.c.signal));
      if (k > 0.02) [["3", 68], ["Asha", 88], ["Pune", 108]].forEach(([s, y], i) =>
        g.text(s as string, lerp(92, cols[i], k), lerp(y as number, 119.5, k) - Math.sin(k * Math.PI) * 14, { weight: 700, color: g.c.signal }));
    },
  },
  Alembic: {
    still: 4,
    draw(g, time) {
      const t = time % 9, down = t > 5 && t < 6, xs = [60, 160, 260];
      const pos = step(t, 1, 0.6) + step(t, 2.8, 0.6) - step(t, 5, 0.6) + step(t, 6.8, 0.6);
      g.line([60, 40, 260, 40], g.c.line, 3);
      g.line([60, 40, lerp(60, 260, pos / 2), 40], g.c.violet, 3);
      ["v1", "v2", "v3"].forEach((v, i) => {
        g.dot(xs[i], 40, 8, pos >= i - 0.02 ? g.c.violet : g.c.line);
        g.text(v, xs[i], 18, { align: "center", color: g.c.muted });
      });
      g.ring(lerp(60, 260, pos / 2), 40, 13, g.c.signal, 2);
      g.text(down ? "downgrade" : "upgrade", 160, 65, { align: "center", mono: true, color: down ? g.c.bad : g.c.signal });
      ["id", "name", "email", "phone"].forEach((c, i) => {
        const k = i < 2 ? 1 : clamp(pos - (i - 2)), x = 36 + i * 64;
        g.alpha(k, () => {
          const y = 84 + (1 - k) * 14;
          g.box(x, y, 58, 22, 5, i < 2 ? g.c.soft : g.grad(x, 0, x + 58, 0));
          g.text(c, x + 29, y + 11.5, { align: "center", weight: 650, color: i < 2 ? g.c.fg : "#fff" });
          for (let r = 0; r < 2; r++) g.box(x, y + 28 + r * 20, 58, 14, 4, null, g.c.line);
        });
      });
    },
  },
  PostgreSQL: {
    still: 3,
    draw(g, time) {
      const t = time % 8, { ctx } = g;
      const a = step(t, 0.3, 0.8), free = step(t, 3.6, 0.6), b = step(t, 1.1, 0.8), told = step(t, 4.3, 0.7);
      ["9:00", "10:00", "11:00", "12:00"].forEach((s, i) => {
        g.box(100, 22 + i * 32, 120, 25, 6, i === 1 ? g.c.soft : g.c.surface, g.c.line);
        g.text(s, 112, 35 + i * 32);
      });
      const locked = a >= 1 && free < 0.3;
      if (locked || free >= 0.3) g.box(100, 54, 120, 25, 6, null, locked ? g.c.violet : g.c.signal, 2);
      if (locked) {
        g.box(196, 65, 12, 9, 2, g.c.violet);
        ctx.beginPath();
        ctx.arc(202, 65, 4, Math.PI, 0);
        ctx.strokeStyle = g.c.violet;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      if (free > 0.3) g.text("booked", 212, 67.5, { align: "right", weight: 650, color: g.c.signal });
      g.pill("Tx A", lerp(36, 66, a * (1 - free)), 67, 50, a >= 1 ? 1 - free : 0);
      const waiting = b >= 1 && told <= 0;
      g.pill("Tx B", lerp(288, 254, b) + (waiting ? Math.sin(time * 14) : 0), 67, 50, 0);
      if (waiting) g.text("waiting", 256, 94, { align: "center", size: 10.5, color: g.c.muted });
      g.alpha(told, () => g.text("slot taken", 264, 94, { align: "center", size: 10.5, weight: 600, color: g.c.bad }));
      g.text("SELECT ... FOR UPDATE", 160, 163, { align: "center", mono: true, size: 10.5, color: g.c.muted });
    },
  },
  Redis: {
    still: 3,
    draw(g, time) {
      const now = ["Asha", "Ravi", "Meera", "Kabir", "Zoya"].map((n, i) => ({
        n, i, s: 420 + 260 * Math.sin(time * 0.42 + i * 1.7) + 90 * Math.sin(time * 0.9 + i * 3.1),
      }));
      now.forEach((p) => {
        // Smooth rank: how many players are ahead, softened around ties.
        const rank = now.reduce((r, q) => (q.i === p.i ? r : r + 1 / (1 + Math.exp((p.s - q.s) / 7))), 0);
        const y = 12 + rank * 32, first = rank < 0.5;
        g.box(16, y, 288, 26, 8, g.c.surface, g.c.line);
        g.alpha(first ? 1 : 0.35, () => g.box(16, y, clamp(p.s / 800) * 262, 26, 8, g.grad(16, 0, 304, 0)));
        g.text(p.n, 28, y + 13.5, { weight: 650, color: first ? "#fff" : g.c.fg });
        g.text(`${Math.round(p.s)}`, 294, y + 13.5, { align: "right", weight: 650 });
      });
    },
  },
  MongoDB: {
    still: 4,
    draw(g, time) {
      [["name", "city"], ["name", "tags[ ]", "score"], ["name", "address{ }", "phone", "age"]].forEach((d, i) => {
        const h = 40 + d.length * 20, x = 14 + i * 102, y = 90 - h / 2 + Math.sin(time * 0.9 + i * 1.6) * 5;
        g.box(x, y, 90, h, 9, g.c.surface, g.c.line);
        g.text("{", x + 10, y + 14, { mono: true, size: 12, color: g.c.violet });
        d.forEach((f, j) =>
          g.alpha(step(time % 8, 0.3 + i * 0.7 + j * 0.35, 0.4), () => {
            g.dot(x + 16, y + 31 + j * 20, 2.6, j ? g.c.signal : g.c.blue);
            g.text(f, x + 24, y + 31 + j * 20, { mono: true, size: 10 });
          }));
        g.text("}", x + 10, y + h - 10, { mono: true, size: 12, color: g.c.violet });
      });
    },
  },
  MySQL: {
    still: 5.4,
    draw(g, time) {
      const t = time % 7, cur = Math.min(2, Math.floor(t / 1.5)), k = clamp((t % 1.5) / 0.7);
      const users = [["1", "Asha"], ["2", "Ravi"], ["3", "Zoya"]], jobs = [["2", "Driver"], ["3", "Nurse"], ["1", "Clerk"]];
      ([[24, "users", users], [216, "jobs", jobs]] as const).forEach(([x, name, rows]) => {
        g.text(name, x + 40, 12, { align: "center", color: g.c.muted, size: 10.5 });
        rows.forEach((r, i) => {
          const on = t < 4.5 && r[0] === users[cur][0];
          g.box(x, 24 + i * 27, 80, 22, 5, g.c.surface, on ? g.c.signal : g.c.line, on ? 1.8 : 1);
          g.text(r[0], x + 12, 35.5 + i * 27, { weight: 700, color: g.c.violet });
          g.text(r[1], x + 28, 35.5 + i * 27);
        });
      });
      users.forEach((u, i) => {
        const j = jobs.findIndex((x) => x[0] === u[0]), p = t >= 4.5 || i < cur ? 1 : i === cur ? k : 0;
        if (p) g.line([106, 35 + i * 27, lerp(106, 214, p), lerp(35 + i * 27, 35 + j * 27, p)], g.c.signal, 1.6);
        g.alpha(step(t, i * 1.5 + 0.7, 0.4), () => {
          const x = 18 + i * 97;
          g.box(x, 126, 90, 28, 7, g.grad(x, 0, x + 90, 0));
          g.text(`${u[1]}, ${jobs[j][1]}`, x + 45, 140.5, { align: "center", weight: 600, color: "#fff" });
        });
      });
    },
  },
  Supabase: {
    still: 2.4,
    draw(g, time) {
      const t = time % 4, n = 40 + Math.floor(time / 4), ins = step(t, 0.2, 0.5), cast = step(t, 0.9, 0.9);
      g.text("Postgres", 66, 18, { align: "center", color: g.c.muted, size: 10.5 });
      for (let i = 0; i < 4; i++) {
        const y = 34 + i * 30 - (i ? (1 - ins) * 30 : 0);
        g.alpha(i ? 1 : ins, () => {
          g.box(16, y, 100, 24, 6, i ? g.c.surface : g.grad(16, 0, 116, 0), i ? g.c.line : null);
          g.text(`row ${n - i}`, 28, y + 12.5, { weight: 600, color: i ? g.c.fg : "#fff" });
        });
      }
      [36, 90, 144].forEach((y) => {
        const v = Math.abs(y - 46), d = cast * (120 + v);
        g.line([116, 46, 180, 46, 180, y, 236, y], g.c.line);
        if (cast > 0 && cast < 1) {
          if (d < 64) g.dot(116 + d, 46, 4, g.c.signal);
          else if (d < 64 + v) g.dot(180, 46 + Math.sign(y - 46) * (d - 64), 4, g.c.signal);
          else g.dot(116 + d - v, y, 4, g.c.signal);
        }
        const lit = step(t, 1.6, 0.3) * (1 - step(t, 3.4, 0.5)) > 0.4;
        g.box(238, y - 18, 66, 36, 7, g.c.surface, lit ? g.c.signal : g.c.line, 1.6);
        g.text(`row ${cast >= 1 ? n : n - 1}`, 271, y + 0.5, { align: "center", color: lit ? g.c.signal : g.c.muted });
      });
    },
  },
  Firestore: {
    still: 4.4,
    draw(g, time) {
      const t = time % 6, msg = "Buy milk", typed = (at: number) => msg.slice(0, Math.floor(clamp((t - at) / 1.4) * msg.length));
      g.line([98, 82, 222, 82], g.c.line, 1.4, [3, 5]);
      if (t > 0.5 && t < 2.2) for (let i = 0; i < 3; i++) g.dot(lerp(100, 220, (t * 1.2 + i / 3) % 1), 82, 3.4, g.c.signal);
      if (t > 3 && t < 3.6) g.dot(lerp(100, 220, (t - 3) / 0.6), 82, 4, g.c.signal);
      [40, 222].forEach((x, i) => {
        const done = t > (i ? 3.6 : 3);
        g.phone(x, 18, 58, 128);
        g.box(x + 5, 36, 48, 22, 5, g.c.soft);
        g.text(typed(i ? 0.8 : 0.3), x + 9, 47.5, { size: 10 });
        g.box(x + 5, 66, 48, 22, 5, g.c.soft);
        g.box(x + 11, 72, 10, 10, 3, done ? g.c.signal : null, done ? null : g.c.muted);
        g.box(x + 26, 75, 20, 4, 2, g.c.muted);
      });
      g.dot(160, 82, 17, g.c.surface);
      g.ring(160, 82, 17, g.c.violet, 1.8);
      [75, 81, 87].forEach((y) => g.box(152, y - 0.5, 16, 3.4, 1.7, g.c.violet));
    },
  },
};
