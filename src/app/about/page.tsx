import type { Metadata } from "next";
import { Suspense } from "react";
import { about, fields, profile } from "@data/portfolio";
import { Page, PageHeader } from "@/components/layout/page";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { TiltCard } from "@/components/motion/tilt-card";
import { Cta } from "@/components/shared/cta";
import { RoleIntro } from "@/components/shared/role-intro";
import { Portrait } from "@/components/shared/portrait";
import { DemoCanvas } from "@/components/skills/demo-canvas";
import { SkillsLab } from "@/components/skills/skills-lab";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name} builds Flutter apps and is moving into agentic AI. See the skills behind both, shown in motion.`,
};

export default function About() {
  return (
    <Page scene="network">
      <PageHeader title={about.headline} />
      <section className="shell grid gap-10 md:grid-cols-[1fr_20rem] md:gap-20">
        <div className="grid content-start gap-6 text-lg leading-relaxed text-muted-foreground">
          {about.story.map((p, i) => (
            <Reveal key={i}><p className={i === 0 ? "text-xl text-foreground" : ""}>{p}</p></Reveal>
          ))}
        </div>
        <Reveal from="right" className="grid content-start gap-10">
          {profile.photoUrl && <Portrait />}
          {about.interests.length > 0 && (
            <div>
              <h2 className="text-xl font-bold">Outside work</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{about.interests.map((x) => <li key={x} className="rounded-lg bg-secondary px-3 py-1.5">{x}</li>)}</ul>
            </div>
          )}
        </Reveal>
      </section>

      <Suspense><RoleIntro /></Suspense>

      <Suspense><section className="defer"><div className="shell pt-28 md:pt-36">
        <SplitHeading>What I do</SplitHeading>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {fields.map((f, i) => (
            <Reveal key={f.id} delay={i * 0.1}>
              <TiltCard className="h-full overflow-hidden rounded-3xl" max={3}>
                <div className="bg-linear-to-br from-blue/15 to-violet/20 p-6">
                  <DemoCanvas name={f.id === "agentic" ? "LLM Agents" : "Flutter"} />
                </div>
                <div className="grid gap-4 p-7 sm:p-9">
                  <h3 className="text-2xl font-bold sm:text-3xl">{f.title}</h3>
                  <p className="text-muted-foreground">{f.body}</p>
                  <ul className="prose-list grid gap-2">{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div></section></Suspense>

      <section className="defer"><div className="shell pt-28 md:pt-36">
        <SplitHeading>Skills, shown working</SplitHeading>
        <p className="lede mt-4 mb-10">Each card acts out what the tool actually does. Pick a category.</p>
        <Suspense><SkillsLab /></Suspense>
      </div></section>
      <Suspense><Cta /></Suspense>
    </Page>
  );
}
