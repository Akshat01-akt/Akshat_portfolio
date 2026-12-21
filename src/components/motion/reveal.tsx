"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section"; from?: "up" | "left" | "right" };

export function Reveal({ children, className, delay = 0, as = "div", from = "up" }: Props) {
  const Tag = m[as];
  const offset = { up: { y: 28 }, left: { x: -36 }, right: { x: 36 } }[from];
  return (
    <Tag
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
