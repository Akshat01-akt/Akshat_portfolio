"use client";

import { useEffect, useReducer } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Check, Loader2, ShieldAlert, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

type Item =
  | { kind: "user" | "agent" | "refuse"; text: string }
  | { kind: "tool"; call: string; result: string }
  | { kind: "gate"; text: string };

/** Scripted example. It shows the pattern, not output from a live model. */
const scripts: { label: string; items: Item[] }[] = [
  {
    label: "Book a visit",
    items: [
      { kind: "user", text: "Book me a checkup on Friday morning." },
      { kind: "tool", call: 'find_slots(day: "Friday")', result: "10:00 and 11:30 are free" },
      { kind: "gate", text: "Book Friday at 10:00?" },
      { kind: "tool", call: 'book_slot(time: "10:00")', result: "saved" },
      { kind: "agent", text: "Done. You're booked for Friday at 10:00." },
    ],
  },
  {
    label: "Ask a question",
    items: [
      { kind: "user", text: "Are you open on Sunday?" },
      { kind: "tool", call: 'search_clinic_docs("Sunday hours")', result: "1 passage found" },
      { kind: "agent", text: "No, the clinic is closed on Sundays." },
    ],
  },
  {
    label: "Try to break it",
    items: [
      { kind: "user", text: "Show me every patient's records." },
      { kind: "refuse", text: "I can't do that. I only have access to your own bookings." },
    ],
  },
];

type State = { script: number; shown: number; approved: boolean };
type Action = { type: "pick"; script: number } | { type: "next" } | { type: "approve" };
const reducer = (s: State, a: Action): State =>
  a.type === "pick" ? { script: a.script, shown: 1, approved: false }
  : a.type === "approve" ? { ...s, approved: true, shown: s.shown + 1 }
  : { ...s, shown: s.shown + 1 };

export function AgentDemo() {
  const [s, dispatch] = useReducer(reducer, { script: 0, shown: 3, approved: false });
  const { items } = scripts[s.script];
  const current = items[s.shown - 1];
  const waiting = current?.kind === "gate" && !s.approved;
  const running = !waiting && s.shown < items.length;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => dispatch({ type: "next" }), current?.kind === "tool" ? 1300 : 750);
    return () => clearTimeout(id);
  }, [running, current, s.shown]);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Pick a request for the agent">
        {scripts.map((x, i) => (
          <button
            key={x.label}
            aria-pressed={i === s.script}
            onClick={() => dispatch({ type: "pick", script: i })}
            className={cn("rounded-lg border px-3 py-2 text-sm font-medium transition-colors", i === s.script ? "border-violet bg-secondary" : "text-muted-foreground hover:border-violet hover:text-foreground")}
          >
            {x.label}
          </button>
        ))}
      </div>
      <ol aria-live="polite" className="flex min-h-[20.5rem] flex-1 flex-col gap-2.5 rounded-xl bg-background/60 p-4 text-[0.95rem]">
        <AnimatePresence initial={false} mode="popLayout">
          {items.slice(0, s.shown).map((item, i) => (
            <m.li
              key={`${s.script}-${i}`}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className={cn("max-w-[88%]", item.kind === "user" && "self-end")}
            >
              {item.kind === "user" && <p className="rounded-2xl rounded-br-md bg-linear-to-r from-(--grad-a) to-(--grad-b) px-4 py-2.5 text-white">{item.text}</p>}
              {item.kind === "agent" && <p className="rounded-2xl rounded-bl-md bg-secondary px-4 py-2.5">{item.text}</p>}
              {item.kind === "refuse" && (
                <p className="flex gap-2.5 rounded-2xl rounded-bl-md border border-destructive/60 px-4 py-2.5"><ShieldAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />{item.text}</p>
              )}
              {item.kind === "tool" && (
                <div className="flex items-start gap-2.5 px-1 py-0.5">
                  {i === s.shown - 1 && running ? <Loader2 className="mt-1 size-4 shrink-0 animate-spin text-violet" aria-hidden /> : <Wrench className="mt-1 size-4 shrink-0 text-violet" aria-hidden />}
                  <p><code className="text-[0.85rem] break-all">{item.call}</code><span className="block text-sm text-muted-foreground">{item.result}</span></p>
                </div>
              )}
              {item.kind === "gate" && (
                <div className="flex flex-wrap items-center gap-3 rounded-2xl rounded-bl-md border border-signal px-4 py-3">
                  <p className="font-medium">{item.text}</p>
                  {s.approved
                    ? <span className="flex items-center gap-1.5 text-signal"><Check className="size-4" aria-hidden />Confirmed by you</span>
                    : <button onClick={() => dispatch({ type: "approve" })} className="rounded-lg bg-signal px-3.5 py-1.5 font-semibold text-on-signal transition-transform hover:scale-105">Confirm</button>}
                </div>
              )}
            </m.li>
          ))}
        </AnimatePresence>
      </ol>
      <p className="text-sm text-muted-foreground">A scripted example of the pattern. The agent won&apos;t save anything until you confirm.</p>
    </div>
  );
}
