import Link from "next/link";
import { featuredSlugs, projects } from "@data/portfolio";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { ProjectCard } from "@/components/projects/project-card";

export function Featured() {
  const list = featuredSlugs.flatMap((s) => projects.find((p) => p.slug === s) ?? []);
  return (
    <section className="defer"><div className="shell pt-28 md:pt-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SplitHeading>Featured projects</SplitHeading>
        <Button variant="outline" size="lg" asChild><Link href="/projects">See all projects</Link></Button>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={i ? (i - 1) * 0.1 : 0} className={i ? "" : "md:col-span-2"}>
            <ProjectCard project={p} wide={i === 0} />
          </Reveal>
        ))}
      </div>
    </div></section>
  );
}
