import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { education as e, profile } from "@data/portfolio";
import { Page, PageHeader } from "@/components/layout/page";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { TiltCard } from "@/components/motion/tilt-card";
import { Certificate } from "@/components/shared/certificate";
import { CgpaRing } from "@/components/shared/cgpa-ring";
import { Cta } from "@/components/shared/cta";

export const metadata: Metadata = {
  title: "Education",
  description: `${profile.name} holds a ${e.degree} from ${e.college}.`,
};

export default function Education() {
  const [campus, building] = e.school.photos;
  return (
    <Page scene="matrix">
      <PageHeader title="Education" />
      <section className="shell">
        <SplitHeading>College</SplitHeading>
        <div className="rise mt-10" style={{ "--i": 3 } as React.CSSProperties}>
          <TiltCard max={0} className="overflow-hidden rounded-3xl">
            {/* The photos are small, so a blurred copy fills the banner and the sharp ones sit on top. */}
            <div className="relative isolate overflow-hidden px-5 py-10 sm:py-14">
              <Image src={e.collegePhotos[0].src} alt="" fill unoptimized className="-z-10 scale-125 object-cover blur-2xl brightness-75" />
              <ul className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
                {e.collegePhotos.map((p) => (
                  <li key={p.src} className="sheen rounded-2xl border-4 border-white/85 shadow-2xl transition-transform duration-500 ease-out-expo hover:-translate-y-2">
                    <Image src={p.src} alt={p.alt} width={p.width} height={p.height} unoptimized className="h-36 w-auto sm:h-48" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid items-center gap-10 p-7 sm:p-10 md:grid-cols-[1fr_auto]">
              <div className="grid gap-3">
                <p className="font-medium text-signal">{e.start} to {e.end}</p>
                <h3 className="text-2xl font-bold sm:text-3xl">{e.college}</h3>
                <p className="lede">{e.degree}, {e.university}</p>
              </div>
              <CgpaRing value={e.cgpa} max={e.cgpaMax} />
            </div>
          </TiltCard>
        </div>
      </section>
      <section className="shell pt-24">
        <SplitHeading>Schooling</SplitHeading>
        <Reveal className="mt-10">
          <TiltCard max={0} className="overflow-hidden rounded-3xl">
            <div className="group relative overflow-hidden">
              <Image src={campus.src} alt={campus.alt} width={campus.width} height={campus.height} sizes="(min-width: 1200px) 74rem, 100vw" className="h-56 w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105 sm:h-auto" />
            </div>
            <div className="grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_auto]">
              <div className="flex flex-wrap items-center gap-6">
                <div className="sheen w-52 rounded-xl border"><Image src={building.src} alt={building.alt} width={building.width} height={building.height} sizes="13rem" className="h-auto w-full" /></div>
                <div className="grid gap-2">
                  <h3 className="text-2xl font-bold">{e.school.name}</h3>
                  {e.school.board && <p className="text-muted-foreground">{e.school.board}</p>}
                </div>
              </div>
              <ul className="flex flex-wrap gap-8">
                {e.school.results.map((r) => (
                  <li key={r.level} className="grid justify-items-center gap-3">
                    <CgpaRing value={r.percent} max={100} suffix="%" label="scored" />
                    <p className="text-center font-semibold">{r.level}{r.year && <span className="block font-normal text-muted-foreground">{r.year}</span>}</p>
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </Reveal>
      </section>
      <section className="shell grid gap-24 pt-24">
        <div>
          <SplitHeading>Certifications</SplitHeading>
          {e.presentations.map((p) => (
            <Reveal key={p.title} className="mt-10">
              <TiltCard max={0} className="grid items-center gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-2">
                <Certificate item={p} />
                <div className="grid gap-4">
                  <p className="font-medium text-signal">Paper presented, {p.dates}</p>
                  <h3 className="text-2xl font-bold sm:text-3xl">{p.title}</h3>
                  <p className="lede">{p.text}</p>
                  <p><span className="font-semibold">{p.event}</span><span className="block text-muted-foreground">{p.venue}</span></p>
                  <ul className="flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="chip rounded-full border bg-secondary px-3 py-1 text-sm font-medium">{t}</li>)}</ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
          {e.certifications.length > 0 && (
            <ul className="mt-8 grid gap-4">
              {e.certifications.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.06} className="glass rounded-2xl p-6">
                  <h3 className="text-xl font-bold">{c.url ? <a href={c.url} target="_blank" rel="noreferrer" className="underline decoration-violet underline-offset-4">{c.title}</a> : c.title}</h3>
                  <p className="mt-1 text-muted-foreground">{c.issuer}, {c.year}</p>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
        {e.achievements.length > 0 && (
          <div>
            <SplitHeading>Achievements</SplitHeading>
            <ul className="prose-list mt-8 grid gap-3 text-lg">{e.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        )}
      </section>
      <Suspense><Cta /></Suspense>
    </Page>
  );
}
