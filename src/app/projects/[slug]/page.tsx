import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { projects } from "@data/portfolio";
import { Page } from "@/components/layout/page";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { TiltCard } from "@/components/motion/tilt-card";
import { Architecture } from "@/components/projects/architecture";
import { Cover } from "@/components/projects/cover";
import { Gallery } from "@/components/projects/gallery";
import { BrandIcon } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const scenes = { receptionist: "tokens", songzy: "equalizer", pulse: "map", job24: "links" } as const;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary } : {};
}

function LinkButton({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  if (!href) return null;
  return <Button size="lg" variant="outline" asChild><a href={href} target="_blank" rel="noreferrer">{icon}{label}</a></Button>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index], next = projects[(index + 1) % projects.length];
  const onPlay = p.demo.startsWith("https://play.google.com/");

  return (
    <Page scene={scenes[p.cover]}>
      <header className="shell grid items-center gap-10 pt-16 md:pt-24 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid gap-5">
          <h1 className="display rise">{p.name}</h1>
          <p className="rise text-lg font-medium text-signal" style={{ "--i": 1 } as React.CSSProperties}>{p.kind}{p.workProject && ", built at work"}</p>
          <p className="rise lede" style={{ "--i": 2 } as React.CSSProperties}>{p.summary}</p>
          {(p.demo || p.github) && (
            <div className="rise flex flex-wrap gap-3 pt-2" style={{ "--i": 3 } as React.CSSProperties}>
              <LinkButton href={p.demo} label={onPlay ? "Get it on Google Play" : "Live demo"} icon={onPlay ? <Play aria-hidden /> : <ExternalLink aria-hidden />} />
              <LinkButton href={p.github} label="GitHub" icon={<BrandIcon name="GitHub" />} />
            </div>
          )}
          {p.workProject && !p.github && <p className="rise text-muted-foreground" style={{ "--i": 4 } as React.CSSProperties}>This is a work project, so the code is private.</p>}
        </div>
        <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
          <div className="group overflow-hidden rounded-3xl border bg-linear-to-br from-blue/20 to-violet/30 p-5 sm:p-8"><Suspense><Cover project={p} full /></Suspense></div>
        </ViewTransition>
      </header>

      {p.results.length > 0 && (
        <section aria-label="Results" className="mt-16 border-y bg-card">
          <dl className="shell flex flex-wrap gap-x-20 gap-y-8 py-10">
            {p.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse">
                <dt className="text-muted-foreground">{r.label}</dt>
                <dd className="font-heading text-5xl font-extrabold tracking-tighter">{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Each section starts up on its own, so no single task blocks the page. */}
      <Suspense><section className="shell grid gap-10 pt-20 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 className="mb-4 text-2xl font-bold">The problem</h2>
          <p className="lede">{p.problem}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-4 text-2xl font-bold">My role</h2>
          <p className="lede">{p.role}</p>
        </Reveal>
        <Reveal className="md:col-span-2">
          <h2 className="mb-4 text-2xl font-bold">Built with</h2>
          <ul className="flex flex-wrap gap-2.5">
            {p.stack.map((s) => (
              <li key={s} className="glass chip flex items-center gap-2.5 rounded-xl px-4 py-2.5 font-medium"><BrandIcon name={s} className="size-5 text-violet" />{s}</li>
            ))}
          </ul>
        </Reveal>
      </section></Suspense>

      <Suspense><section className="shell pt-28">
        <SplitHeading>How a request moves through it</SplitHeading>
        <div className="mt-10"><Architecture stages={p.architecture} /></div>
      </section></Suspense>

      <Suspense><section className="defer shell pt-28 pb-4">
        <SplitHeading>Key features</SplitHeading>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {p.features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 2) * 0.08}>
              <TiltCard className="h-full p-7" max={4}>
                <h3 className="text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-muted-foreground">{f.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </section></Suspense>

      <Suspense><section className="shell grid gap-10 pt-28 lg:grid-cols-[1fr_1.6fr]">
        <SplitHeading className="max-w-[12ch] self-start lg:sticky lg:top-28">Engineering behind it</SplitHeading>
        <dl className="divide-y border-y">
          {p.concepts.map((c) => (
            <Reveal key={c.title} className="py-7">
              <dt className="font-heading text-xl font-bold">{c.title}</dt>
              <dd className="mt-2 max-w-[62ch] text-lg text-muted-foreground">{c.text}</dd>
            </Reveal>
          ))}
        </dl>
      </section></Suspense>

      {p.screenshots.length > 0 && (
        <Suspense><section className="defer shell pt-28 pb-4">
          <SplitHeading>Screenshots</SplitHeading>
          <div className="mt-6"><Gallery shots={p.screenshots} /></div>
        </section></Suspense>
      )}

      <Suspense><nav aria-label="Next project" className="defer shell pt-28 pb-4 [contain-intrinsic-size:auto_28rem]">
        <Link href={`/projects/${next.slug}`} className="group glass spotlight grid items-center gap-8 overflow-hidden rounded-3xl p-7 transition-colors duration-500 hover:border-violet sm:p-12 md:grid-cols-[1fr_20rem]">
          <span>
            <span className="text-lg text-muted-foreground">Next project</span>
            <span className="title mt-2 flex flex-wrap items-center gap-x-5">
              {next.name}
              <ArrowRight aria-hidden className="size-10 text-violet transition-transform duration-500 ease-out-expo group-hover:translate-x-4" />
            </span>
          </span>
          <ViewTransition name={`cover-${next.slug}`} share="morph" default="none">
            <div className="overflow-hidden rounded-2xl bg-linear-to-br from-blue/20 to-violet/30 p-4"><Cover project={next} /></div>
          </ViewTransition>
        </Link>
      </nav></Suspense>
    </Page>
  );
}
