"use client";

import * as m from "motion/react-m";

export function CgpaRing({ value, max, label = `CGPA of ${max}`, suffix = "" }: { value: number; max: number; label?: string; suffix?: string }) {
  return (
    <div className="relative grid size-44 place-items-center">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
        <defs><linearGradient id="cgpa"><stop stopColor="var(--blue)" /><stop offset="1" stopColor="var(--violet)" /></linearGradient></defs>
        <circle cx="60" cy="60" r="53" fill="none" stroke="var(--input)" strokeWidth="7" />
        <m.circle
          cx="60" cy="60" r="53" fill="none" stroke="url(#cgpa)" strokeWidth="7" strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: value / max }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <p className="text-center">
        <span className="block font-heading text-5xl font-extrabold tracking-tighter">{suffix ? value : value.toFixed(1)}{suffix && <span className="text-3xl">{suffix}</span>}</span>
        <span className="text-muted-foreground">{label}</span>
      </p>
    </div>
  );
}
