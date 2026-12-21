import { ViewTransition } from "react";
import Link from "next/link";
import type { Project } from "@data/portfolio";
import { Cover } from "./cover";
import { TiltCard } from "@/components/motion/tilt-card";
import { cn } from "@/lib/utils";

export function ProjectCard({ project: p, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <TiltCard className="group h-full overflow-hidden" max={wide ? 3 : 6}>
      <Link href={`/projects/${p.slug}`} className={cn("grid h-full content-start rounded-2xl", wide && "lg:grid-cols-[1.25fr_1fr] lg:content-stretch")}>
        <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
          <div className={cn("grid place-items-center overflow-hidden bg-linear-to-br from-blue/15 to-violet/25 p-5 *:w-full", wide && "lg:p-8")}>
            <Cover project={p} className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]" />
          </div>
        </ViewTransition>
        <div className={cn("flex flex-col gap-3 p-6", wide && "justify-center lg:p-10")}>
          <h3 className={cn("font-bold", wide ? "text-3xl lg:text-4xl" : "text-2xl")}>{p.name}</h3>
          <p className="text-sm font-medium text-signal">{p.kind}{p.workProject && ", built at work"}</p>
          <p className="text-muted-foreground">{p.summary}</p>
          <ul className={cn("flex flex-wrap gap-1.5 pt-3", !wide && "mt-auto")}>
            {p.stack.map((s) => <li key={s} className="chip rounded-md bg-secondary px-2.5 py-1 text-sm">{s}</li>)}
          </ul>
        </div>
      </Link>
    </TiltCard>
  );
}
