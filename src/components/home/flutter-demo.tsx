"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const tree = [
  { id: "Scaffold", depth: 0 }, { id: "AppBar", depth: 1 }, { id: "ListView", depth: 1 },
  { id: "JobCard", depth: 2 }, { id: "Switch", depth: 2 }, { id: "FloatingActionButton", depth: 1 },
];
const seeds = [
  { name: "Blue", a: "#2f62e6", soft: "#dbe5ff" }, { name: "Violet", a: "#7c3fe4", soft: "#eadfff" },
  { name: "Teal", a: "#0b7a70", soft: "#cdf3ee" }, { name: "Rose", a: "#c22b5e", soft: "#ffdce7" },
];

export function FlutterDemo() {
  const [pick, setPick] = useState("JobCard");
  const [seed, setSeed] = useState(0);
  const [ios, setIos] = useState(false);
  const [on, setOn] = useState(true);
  const { a, soft } = seeds[seed];
  const ring = (id: string) => cn("transition-shadow duration-300", pick === id && "shadow-[0_0_0_3px_#12b5a3]");

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setSeed((seed + 1) % seeds.length)} className="flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:border-violet">
          <Zap className="size-4 text-violet" aria-hidden />Hot reload
        </button>
        <div role="group" aria-label="Platform" className="flex rounded-lg border p-0.5">
          {["Android", "iOS"].map((p, i) => (
            <button key={p} aria-pressed={ios === !!i} onClick={() => setIos(!!i)} className={cn("rounded-md px-3 py-1.5 text-sm font-medium transition-colors", ios === !!i ? "bg-secondary" : "text-muted-foreground hover:text-foreground")}>{p}</button>
          ))}
        </div>
      </div>
      <div className="grid min-h-[20.5rem] flex-1 grid-cols-[1fr_auto] items-center gap-3 rounded-xl bg-background/60 p-4">
        <ul className="text-[0.85rem]">
          {tree.map((n) => (
            <li key={n.id} style={{ paddingLeft: `${n.depth * 0.8}rem` }}>
              <button
                aria-pressed={pick === n.id}
                onClick={() => setPick(n.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setPick(n.id)}
                className={cn("w-full rounded-md px-2 py-2 text-left break-all transition-colors", pick === n.id ? "bg-secondary font-semibold text-signal" : "text-muted-foreground hover:text-foreground")}
              >
                <code>{n.id}</code>
              </button>
            </li>
          ))}
        </ul>
        {/* Miniature app. Decorative: the tree on the left names each part. */}
        <m.div
          aria-hidden
          animate={{ borderRadius: ios ? 34 : 20 }}
          className={cn("relative h-[19rem] w-[9.75rem] overflow-hidden border-[5px] border-[#2a3258] bg-white text-[#141833]", ring("Scaffold"))}
        >
          <m.div animate={{ backgroundColor: a }} className={cn("relative z-10 flex h-14 items-end px-3 pb-2 text-white", ios && "justify-center", ring("AppBar"))}>
            <m.span layout className={cn("absolute top-1.5 rounded-full bg-black/40", ios ? "left-1/2 h-2.5 w-11 -translate-x-1/2" : "left-1/2 size-2")} />
            <m.span layout="position" className="text-sm font-bold">Jobs near you</m.span>
          </m.div>
          <div className={cn("grid gap-2 p-2.5", ring("ListView"))}>
            {["Site supervisor", "Delivery lead"].map((t) => (
              <m.div key={t} animate={{ backgroundColor: soft, borderRadius: ios ? 14 : 9 }} className={cn("p-2.5", ring("JobCard"))}>
                <p className="text-xs font-bold">{t}</p>
                <p className="text-[0.7rem] opacity-75">Full-time</p>
              </m.div>
            ))}
            <div className={cn("flex items-center justify-between rounded-lg px-1.5 py-1 text-xs", ring("Switch"))}>
              Job alerts
              <button tabIndex={-1} onClick={() => setOn(!on)} className="flex w-9 rounded-full p-0.5" style={{ background: on ? a : "#b9bfd6", justifyContent: on ? "flex-end" : "flex-start" }}>
                <m.span layout className={cn("block rounded-full bg-white", ios ? "size-4" : "size-3.5")} />
              </button>
            </div>
          </div>
          <m.div animate={{ backgroundColor: a, borderRadius: ios ? 22 : 13 }} className={cn("absolute right-3 bottom-4 grid size-11 place-items-center text-2xl font-light text-white", ring("FloatingActionButton"))}>+</m.div>
        </m.div>
      </div>
      <p className="text-sm text-muted-foreground">Pick a widget to find it on screen. Hot reload changes the theme without losing your place.</p>
    </div>
  );
}
