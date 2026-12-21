"use client";

import { useRef, useState } from "react";
import { AnimatePresence, useInView } from "motion/react";
import * as m from "motion/react-m";
import { skillGroups } from "@data/portfolio";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/motion/tilt-card";
import { BrandIcon } from "@/components/shared/icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DemoCanvas } from "./demo-canvas";

/** The first card widens to fill what would otherwise be a gap in the last row. */
const span = (i: number, n: number) => cn(i === 0 && n % 2 && "sm:col-span-2", i === 0 && n % 3 === 1 && "lg:col-span-3", i === 0 && n % 3 === 0 && "lg:col-span-1");
const lead = (n: number) => cn(n % 2 && "sm:grid sm:grid-cols-[1.4fr_1fr]", n % 3 === 0 && "lg:block", n % 3 === 1 && "lg:grid lg:grid-cols-[1.1fr_1fr]");

/** Every skill as a card whose background acts out how the skill works. */
export function SkillsLab() {
  const [tab, setTab] = useState(skillGroups[0].id);
  const root = useRef<HTMLDivElement>(null);
  // Until the section is close, the page carries a plain text list instead of the cards.
  const near = useInView(root, { once: true, margin: "900px 0px" });
  return (
    <Tabs ref={root} value={tab} onValueChange={setTab} className="gap-8">
      <div className="-mx-5 overflow-x-auto px-5 py-1 [scrollbar-width:none]">
        <TabsList aria-label="Skill categories" className="glass h-auto! gap-1 rounded-xl p-1.5">
          {skillGroups.map((g) => (
            <TabsTrigger
              key={g.id}
              value={g.id}
              className="relative h-auto flex-none rounded-lg border-0 px-4 py-2.5 text-[0.95rem] data-active:bg-transparent! data-active:text-white! data-active:shadow-none!"
            >
              {tab === g.id && <m.span layoutId="skill-tab" className="absolute inset-0 rounded-lg bg-linear-to-r from-(--grad-a) to-(--grad-b)" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{g.title}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {skillGroups.map((g) => (
        // forceMount keeps every skill in the HTML for search engines.
        <TabsContent key={g.id} value={g.id} forceMount className="text-base data-[state=inactive]:hidden">
          <p className="lede mb-6">{g.blurb}</p>
          <AnimatePresence>
            {near && tab === g.id && (
              <m.ul initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.055 } } }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {g.skills.map((s, i) => (
                  <m.li key={s.name} className={span(i, g.skills.length)} variants={{ hide: { opacity: 0, y: 24, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } } }}>
                    <TiltCard className={cn("group h-full overflow-hidden", i === 0 && lead(g.skills.length))} max={i ? 5 : 3}>
                      <div className="bg-linear-to-b from-blue/10 to-violet/10 p-3">
                        <DemoCanvas name={s.name} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                      </div>
                      <div className="self-center p-5">
                        <h3 className={cn("flex items-center gap-2.5 text-xl font-bold", i === 0 && g.skills.length % 3 === 1 && "lg:text-3xl")}>
                          <BrandIcon name={s.name} className="size-5 shrink-0 text-violet" />
                          {s.name}
                        </h3>
                        <p className="mt-1.5 text-muted-foreground">{s.text}</p>
                      </div>
                    </TiltCard>
                  </m.li>
                ))}
              </m.ul>
            )}
          </AnimatePresence>
          {(!near || tab !== g.id) && <ul>{g.skills.map((s) => <li key={s.name}>{s.name}: {s.text}</li>)}</ul>}
        </TabsContent>
      ))}
    </Tabs>
  );
}
