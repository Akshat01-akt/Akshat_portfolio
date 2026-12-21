import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { experience, profile, projects } from "@data/portfolio";
import { Page, PageHeader } from "@/components/layout/page";
import { TiltCard } from "@/components/motion/tilt-card";
import { DemoCanvas } from "@/components/skills/demo-canvas";
import { Cta } from "@/components/shared/cta";
import { Timeline } from "@/components/shared/timeline";

export const metadata: Metadata = {
  title: "Experience",
  description: `Where ${profile.name} has worked: ${experience.map((e) => `${e.role} at ${e.company}`).join("; ")}.`,
};

export default function Experience() {
  return (
    <Page scene="git">
      <PageHeader title="Work so far">Shipping mobile apps professionally, after starting out on the web.</PageHeader>
      <section className="shell max-w-4xl" aria-label="Work history">
        <Timeline>
          {experience.map((e) => (
            <TiltCard key={e.role} max={2} className="group grid gap-4 p-6 sm:p-8">
              <header className="grid items-center gap-5 sm:grid-cols-[1fr_15rem]">
                <div>
                <p className="font-medium text-signal">{e.start} to {e.end}</p>
                <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{e.role}</h2>
                <p className="mt-1 text-lg text-muted-foreground">{e.company}</p>
                </div>
                <div className="overflow-hidden rounded-xl border bg-linear-to-br from-blue/15 to-violet/20 p-2 max-sm:order-first"><DemoCanvas name={e.demo} className="transition-transform duration-500 group-hover:scale-105" /></div>
              </header>
              <ul className="prose-list grid gap-2 text-lg">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {e.projects.length > 0 && (
                <ul className="flex flex-wrap gap-2 pt-1">
                  {e.projects.map((slug) => {
                    const p = projects.find((x) => x.slug === slug);
                    return p && <li key={slug}><Link href={`/projects/${slug}`} className="inline-block rounded-lg border px-4 py-2 font-medium transition-colors hover:border-violet hover:bg-secondary">See {p.name}</Link></li>;
                  })}
                </ul>
              )}
            </TiltCard>
          ))}
        </Timeline>
      </section>
      <Suspense><Cta /></Suspense>
    </Page>
  );
}
