"use client";

import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Glass card with a cursor spotlight and, unless max is 0, a 3D tilt. */
export function TiltCard({ children, className, max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const reduced = useReducedMotion();
  const spring = { stiffness: 180, damping: 20 };
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (reduced) return;
    rotateX.set((0.5 - py) * max);
    rotateY.set((px - 0.5) * max);
  };
  return (
    <m.div
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={move}
      onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}
      className={cn("glass spotlight rounded-2xl", className)}
    >
      {children}
    </m.div>
  );
}
