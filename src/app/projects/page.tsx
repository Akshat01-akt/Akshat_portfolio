import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@data/portfolio";
import { Page, PageHeader } from "@/components/layout/page";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Cta } from "@/components/shared/cta";

export const metadata: Metadata = {
  title: "Projects",
  description: `${projects.map((p) => p.name).join(", ")}: AI agents, Flutter apps and the backends behind them.`,
};

export default function Projects() {
  return (
    <Page scene="circuit">
      <PageHeader title="Things I've built">Two from my job, two of my own.</PageHeader>
      <section className="shell" aria-labelledby="all-projects">
        <h2 id="all-projects" className="sr-only">All projects</h2>
        <Suspense><ProjectGrid items={projects.map((p) => ({ slug: p.slug, categories: p.categories, card: <Suspense><ProjectCard project={p} /></Suspense> }))} /></Suspense>
      </section>
      <Suspense><Cta /></Suspense>
    </Page>
  );
}
