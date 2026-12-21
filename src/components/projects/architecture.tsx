"use client";

import { Fragment, useEffect, useReducer, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Check, Pause, Play } from "lucide-react";
import type { ArchitectureStage } from "@data/portfolio";
import { cn } from "@/lib/utils";

type State = { at: number; playing: boolean; approved: boolean };
type Action = { type: "next"; count: number } | { type: "go"; at: number } | { type: "toggle" } | { type: "approve" };
const reducer = (s: State, a: Action): State => {
  switch (a.type) {
    case "next": return s.at + 1 >= a.count ? { ...s, at: 0, approved: false } : { ...s, at: s.at + 1 };
    case "go": return { at: a.at, playing: false, approved: false };
    case "toggle": return { ...s, playing: !s.playing };
    case "approve": return { at: s.at + 1, playing: true, approved: true };
  }
};

/** A request travels stage by stage. A stage with a gate waits for the visitor. */
export function Architecture({ stages }: { stages: ArchitectureStage[] }) {
  const [s, dispatch] = useReducer(reducer, { at: 0, playing: true, approved: false });
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const active = stages[s.at];
  const waiting = !!active.gate && !s.approved;

  useEffect(() => {
    if (!s.playing || !inView || waiting || reduced) return;
    const id = setTimeout(() => dispatch({ type: "next", count: stages.length }), s.at === stages.length - 1 ? 3600 : 2300);
    return () => clearTimeout(id);
  }, [s, inView, waiting, reduced, stages.length]);

  return (
    <div ref={ref} className="glass spotlight rounded-3xl p-5 sm:p-8">
      <ol className="flex flex-col lg:flex-row lg:items-stretch">
        {stages.map((stage, i) => {
          const on = i === s.at, done = i < s.at;
          return (
            <Fragment key={stage.title}>
              {i > 0 && (
                <li aria-hidden className="relative mx-auto h-7 w-0.5 shrink-0 bg-input lg:mx-0 lg:h-0.5 lg:w-auto lg:min-w-4 lg:flex-1 lg:self-center">
                  <m.span
                    className="absolute inset-0 origin-top bg-linear-to-b from-blue to-violet lg:origin-left lg:bg-linear-to-r"
                    initial={false}
                    animate={{ opacity: i <= s.at ? 1 : 0, scale: i <= s.at ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  {i === s.at && !reduced && (
                    <m.span
                      key={s.at}
                      className="absolute -top-1 -left-1 size-2.5 rounded-full bg-signal shadow-[0_0_14px_var(--signal)]"
                      initial={{ offsetDistance: "0%", opacity: 1, top: "-10%", left: "0%" }}
                      animate={{ opacity: 0, top: ["-10%", "100%"], left: ["0%", "100%"] }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                </li>
              )}
              <li className="lg:max-w-44 lg:min-w-0 lg:flex-[3]">
                <button
                  onClick={() => dispatch({ type: "go", at: i })}
                  aria-current={on ? "step" : undefined}
                  className={cn(
                    "flex h-full w-full flex-col gap-3 rounded-2xl border p-4 text-left transition-all duration-500",
                    on ? "border-violet bg-secondary shadow-[0_0_40px_-12px_var(--violet)]" : done ? "border-blue/60" : "hover:border-violet",
                  )}
                >
                  <span className="font-heading font-bold">{stage.title}</span>
                  <span className="flex flex-wrap gap-1.5 lg:flex-col">
                    {stage.nodes.map((n) => (
                      <span key={n} className={cn("rounded-lg px-2.5 py-1.5 text-sm transition-colors duration-500", on ? "bg-linear-to-r from-(--grad-a) to-(--grad-b) text-white" : "bg-secondary")}>{n}</span>
                    ))}
                  </span>
                </button>
              </li>
            </Fragment>
          );
        })}
      </ol>
      <div className="mt-6 flex min-h-24 flex-wrap items-center gap-x-6 gap-y-4 border-t pt-6 sm:min-h-16">
        <p className="min-w-0 flex-1 basis-60 text-lg" aria-live="polite">
          <strong className="font-semibold">{active.title}.</strong> <span className="text-muted-foreground">{active.detail}</span>
        </p>
        {active.gate && !s.approved && (
          <m.button
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={() => dispatch({ type: "approve" })}
            className="flex items-center gap-2 rounded-xl bg-signal px-5 py-3 font-semibold text-on-signal"
          >
            <Check className="size-5" aria-hidden />{active.gate.action}
          </m.button>
        )}
        <button onClick={() => dispatch({ type: "toggle" })} aria-label={s.playing ? "Pause the walkthrough" : "Play the walkthrough"} className="grid size-11 place-items-center rounded-xl border transition-colors hover:border-violet motion-reduce:hidden">
            {s.playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
          </button>
      </div>
    </div>
  );
}
