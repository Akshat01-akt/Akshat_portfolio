"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const format = (n: number, digits: number) => n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Server-renders the final number, then counts up to it once in view. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const digits = Number.isInteger(value) ? 0 : 1;
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const run = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { el.textContent = format(v, digits); } });
    return () => { run.stop(); el.textContent = format(value, digits); };
  }, [inView, reduced, value, digits]);
  return <span className="tabular-nums"><span ref={ref}>{format(value, digits)}</span>{suffix}</span>;
}
