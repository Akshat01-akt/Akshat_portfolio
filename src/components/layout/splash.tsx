import type { CSSProperties } from "react";
import { profile, splash } from "@data/portfolio";

/**
 * Runs before paint. Shows the splash once per browser tab, never with reduced motion.
 * data-intro is "" while it plays, "out" while it leaves, then removed.
 */
export const splashScript = splash.enabled && `try{(function(){
if(sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
sessionStorage.setItem("intro","1");
var d=document.documentElement;
d.dataset.intro="";
var e=["click","keydown","wheel","touchmove"];
function out(){if(d.dataset.intro!=="")return;clearTimeout(t);e.forEach(function(n){removeEventListener(n,out)});d.dataset.intro="out";setTimeout(function(){delete d.dataset.intro;dispatchEvent(new Event("introend"))},650)}
var t=setTimeout(out,${splash.seconds * 1000});
e.forEach(function(n){addEventListener(n,out,{passive:true})})
})()}catch(e){}`;

/** Code drifting up behind the card: text, left %, start delay (s), duration (s), size (rem). */
const code: [string, number, number, number, number][] = [
  ["async def run(agent):", 4, -3, 11, 1.05],
  ["Widget build(context)", 71, -7, 12, 1.1],
  ["</>", 20, -8, 9, 3.2],
  ["await tool.call(args)", 77, -1.5, 10, 0.95],
  ["{ }", 88, -5, 9.5, 3.4],
  ["runApp(MyApp());", 9, -10, 13, 1.15],
  ["if confirmed: book()", 12, -5.5, 12, 0.9],
  ["git push origin main", 74, -10.5, 12.5, 0.9],
  ["=>", 73, -4, 8.5, 2.6],
  ["flutter run", 2, -2, 11.5, 1],
  ["@app.post(\"/chat\")", 82, -8.5, 13, 0.95],
  ["( )", 6, -11, 10.5, 2.4],
];

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Lines of code on the laptop: x, y, width, colour. They type out one after another. */
const lines: [number, number, number, string][] = [
  [140, 88, 52, "#a672ff"], [200, 88, 78, "#e8ecff"],
  [156, 110, 38, "#4fe3d0"], [202, 110, 96, "#5b8fff"],
  [156, 132, 74, "#e8ecff"], [238, 132, 34, "#a672ff"],
  [172, 154, 58, "#5b8fff"], [238, 154, 66, "#4fe3d0"],
  [156, 176, 46, "#a672ff"],
];

function DeveloperIcon() {
  return (
    <svg viewBox="0 0 480 320" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="dev" x1="80" y1="40" x2="400" y2="270" gradientUnits="userSpaceOnUse"><stop stopColor="#5b8fff" /><stop offset="1" stopColor="#b27dff" /></linearGradient>
      </defs>
      <rect x="112" y="44" width="256" height="174" rx="16" fill="#0a1026" />
      <g className="intro-draw" stroke="url(#dev)" strokeWidth="7">
        <path pathLength={1} d="M112 218 V60 a16 16 0 0 1 16-16 H352 a16 16 0 0 1 16 16 V218" />
        <path pathLength={1} d="M76 218 H404 L388 246 a12 12 0 0 1-10 6 H102 a12 12 0 0 1-10-6 Z" />
        <path pathLength={1} d="M212 219 H268" />
      </g>
      <g fill="#7f8cc9"><circle cx="134" cy="64" r="4" /><circle cx="148" cy="64" r="4" /><circle cx="162" cy="64" r="4" /></g>
      <g strokeWidth="8">{lines.map(([x, y, w, c], i) => <path key={i} className="intro-line" style={vars({ "--i": i })} stroke={c} d={`M${x} ${y} h${w}`} />)}</g>
      <rect className="intro-caret" x="214" y="168" width="4" height="17" rx="2" fill="#e8ecff" />
      <g className="intro-badge">
        <circle cx="374" cy="196" r="44" fill="#070b1a" /><circle cx="374" cy="196" r="38" fill="url(#dev)" />
        <path stroke="#fff" strokeWidth="6" d="M360 184 L347 196 L360 208 M388 184 L401 196 L388 208 M379 180 L369 212" />
      </g>
    </svg>
  );
}

export function Splash() {
  if (!splash.enabled) return null;
  let n = 0;
  return (
    <div className="intro" aria-hidden>
      <div className="intro-floor"><i /></div>
      <div className="intro-code">
        {code.map(([text, x, delay, time, size]) => (
          <span key={text} style={vars({ left: `${x}%`, animationDelay: `${delay}s`, animationDuration: `${time}s`, fontSize: `${size}rem` })}>{text}</span>
        ))}
      </div>
      <div className="intro-stage">
        <div className="intro-card">
          <div className="intro-screen"><DeveloperIcon /></div>
        </div>
        <p className="intro-name">
          {profile.name.split(" ").map((word) => (
            <span key={word}>{[...word].map((c) => <b key={n} style={vars({ "--i": n++ })}>{c}</b>)}</span>
          ))}
        </p>
        <p className="intro-roles">{profile.roles.map((r) => <span key={r}>{r}</span>)}</p>
        <div className="intro-bar"><i style={{ animationDuration: `${splash.seconds}s` }} /></div>
        <p className="intro-skip">Tap or press any key to skip</p>
      </div>
    </div>
  );
}
