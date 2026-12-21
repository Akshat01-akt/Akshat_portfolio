"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { Project, ProjectCategory } from "@data/portfolio";
import { cn } from "@/lib/utils";

const filters = ["All", "AI", "Flutter", "Full-stack"] as const;

/** Cards are rendered on the server and passed in, so only the filter ships as JS. */
export function ProjectGrid({ items }: { items: { slug: string; categories: Project["categories"]; card: React.ReactNode }[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  // Measuring every card is costly at startup, so it waits until someone reaches for the filter.
  const [armed, setArmed] = useState(false);
  const arm = () => setArmed(true);
  const match = (c: ProjectCategory[]) => filter === "All" || c.includes(filter);
  const shown = items.filter((p) => match(p.categories));
  return (
    <>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects" onPointerEnter={arm} onFocus={arm}>
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            className={cn("relative isolate rounded-lg px-4 py-2.5 font-medium transition-colors", f === filter ? "text-white" : "text-muted-foreground hover:text-foreground")}
          >
            {f === filter && <m.span layoutId="project-filter" className="absolute inset-0 -z-10 rounded-lg bg-linear-to-r from-(--grad-a) to-(--grad-b)" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            {f}
          </button>
        ))}
        <p aria-live="polite" className="ml-auto text-muted-foreground">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      </div>
      <ul className="relative mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <m.li
              key={p.slug}
              layout={armed}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              {p.card}
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
