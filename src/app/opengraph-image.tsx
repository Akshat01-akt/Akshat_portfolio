import { ImageResponse } from "next/og";
import { profile } from "@data/portfolio";

export const alt = `${profile.name}, ${profile.roles.join(" and ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  // A small network on the right, echoing the site's hero.
  const layers = [3, 5, 4, 2].map((n, l) => Array.from({ length: n }, (_, i) => [760 + l * 120, 315 + (i - (n - 1) / 2) * 96]));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#070b1a", color: "#e8ecff", padding: 80 }}>
        <svg width="1200" height="630" style={{ position: "absolute", left: 0, top: 0 }}>
          {layers.slice(0, -1).flatMap((a, l) => a.flatMap(([x, y]) => layers[l + 1].map(([p, q]) => <line key={`${x}-${y}-${p}-${q}`} x1={x} y1={y} x2={p} y2={q} stroke="#5b8fff" strokeOpacity="0.35" strokeWidth="2" />)))}
          {layers.flatMap((a, l) => a.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="13" fill={["#5b8fff", "#7f80ff", "#a672ff", "#4fe3d0"][l]} />))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 640 }}>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -4, display: "flex", flexDirection: "column" }}>
            {profile.name.split(" ").map((w) => <span key={w}>{w}</span>)}
          </div>
          <div style={{ marginTop: 36, fontSize: 38, color: "#a9b8ff", display: "flex", flexDirection: "column" }}>
            {profile.roles.map((r) => <span key={r}>{r}</span>)}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
