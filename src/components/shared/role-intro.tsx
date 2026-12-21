import Link from "next/link";
import { about } from "@data/portfolio";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { TiltCard } from "@/components/motion/tilt-card";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "./icons";
import { ResumeButton } from "./resume-button";

/** Turns **marked** words into highlights. */
const mark = (text: string, className: string) =>
  text.split("**").map((part, i) => (i % 2 ? <strong key={i} className={className}>{part}</strong> : part));

/** The short version for someone hiring: who I am, what I use, and the proof. */
export function RoleIntro() {
  const { lead, paragraphs, quote, glance } = about.role;
  return (
    <section className="shell pt-28 md:pt-36">
      <SplitHeading>About my role</SplitHeading>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <Reveal className="grid content-start gap-6">
          <p className="font-heading text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">{mark(lead, "gradient-text font-bold")}</p>
          {paragraphs.map((p) => <p key={p} className="max-w-[62ch] text-lg leading-relaxed text-muted-foreground">{mark(p, "font-semibold text-foreground")}</p>)}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button size="lg" asChild><Link href="/projects">See my work</Link></Button>
            <ResumeButton />
          </div>
        </Reveal>
        <Reveal from="right">
          <TiltCard max={3} className="rounded-3xl p-7 sm:p-8">
            <h3 className="text-xl font-bold">At a glance</h3>
            <dl className="mt-2 divide-y">
              {glance.map((g) => (
                <div key={g.title} className="py-5 last:pb-0">
                  <dt className="font-semibold text-signal">{g.title}</dt>
                  <dd className="mt-1">
                    {g.text}
                    {g.tags.length > 0 && (
                      <span className="mt-3 flex flex-wrap gap-2">
                        {g.tags.map((t) => <span key={t} className="chip flex items-center gap-1.5 rounded-lg border bg-secondary px-2.5 py-1 text-sm font-medium"><BrandIcon name={t} className="size-3.5 text-violet" />{t}</span>)}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </TiltCard>
        </Reveal>
      </div>
      <Reveal className="mt-16 md:mt-20">
        <blockquote className="mx-auto max-w-[26ch] text-center font-heading text-[clamp(1.7rem,1.2rem+2.2vw,3rem)] leading-tight font-bold tracking-tight text-balance sm:max-w-[30ch]">
          {mark(quote, "gradient-text")}
        </blockquote>
      </Reveal>
    </section>
  );
}
