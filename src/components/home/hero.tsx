"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { MapPin } from "lucide-react";
import { profile } from "@data/portfolio";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { HeroVisual } from "@/components/three/hero-visual";
import { cn } from "@/lib/utils";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

export function Hero({ resume, avatar }: { resume: React.ReactNode; avatar: React.ReactNode }) {
  const [role, setRole] = useState(0);
  // Choosing a role by hand stops the rotation.
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 6000);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <section className="shell grid items-center gap-4 pt-10 pb-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.08fr_1fr] lg:gap-6 lg:py-0">
      <div className="grid gap-6">
        <h1 className="font-heading text-[clamp(3.4rem,2rem+7vw,7.5rem)] leading-[0.88] font-extrabold tracking-[-0.055em]">
          {profile.name.split(" ").map((w, n) => (
            <span key={w} className="rise block" style={i(n)}>{w}{" "}</span>
          ))}
        </h1>

        <p className="rise grid font-heading text-[clamp(1.5rem,1.1rem+1.7vw,2.4rem)] leading-tight font-bold tracking-tight" style={i(2)}>
          <span className="sr-only">{profile.roles.join(" and ")}</span>
          {/* Every role sits in one grid cell, so the line never changes height. */}
          {profile.roles.map((r) => <span key={r} aria-hidden className="invisible [grid-area:1/1]">{r}</span>)}
          <span aria-hidden className="[grid-area:1/1]">
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={role}
                className="inline-block"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                {profile.roles[role].split("").map((c, n) => (
                  <m.span
                    key={n}
                    className="gradient-text inline-block whitespace-pre pb-1"
                    initial={{ opacity: 0, y: "0.5em", rotateX: -70 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: n * 0.022, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {c}
                  </m.span>
                ))}
              </m.span>
            </AnimatePresence>
          </span>
        </p>

        <p className="rise lede max-w-[46ch]" style={i(3)}>{profile.tagline}</p>

        <div className="rise flex flex-wrap gap-3 pt-1" style={i(4)}>
          <Magnetic><Button size="lg" asChild><Link href="/projects">View Projects</Link></Button></Magnetic>
          <Magnetic>{resume}</Magnetic>
          <Magnetic><Button size="lg" variant="outline" asChild><Link href="/contact">Contact Me</Link></Button></Magnetic>
        </div>

        <div className="rise flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground" style={i(5)}>
          {avatar}
          <span className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden />{profile.location}</span>
          {profile.availability && (
            <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-signal" aria-hidden />{profile.availability}</span>
          )}
        </div>
      </div>

      <div className="relative -mx-5 h-[22rem] sm:mx-0 lg:-mr-[min(6rem,calc((100vw-74rem)/2))] lg:-ml-10 lg:h-[min(46rem,86svh)]">
        <HeroVisual shape={role} />
        <div role="group" aria-label="Choose what the particles form" className="glass absolute bottom-2 left-1/2 flex -translate-x-1/2 rounded-xl p-1 backdrop-blur-md">
          {["Agents", "Apps"].map((label, n) => (
            <button
              key={label}
              aria-pressed={role === n}
              onClick={() => { setRole(n); setAuto(false); }}
              className={cn("relative rounded-lg px-5 py-2 text-sm font-semibold transition-colors", role === n ? "text-white" : "text-muted-foreground hover:text-foreground")}
            >
              {role === n && <m.span layoutId="hero-shape" className="absolute inset-0 -z-10 rounded-lg bg-linear-to-r from-(--grad-a) to-(--grad-b)" />}
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
