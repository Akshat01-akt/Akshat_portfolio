import { Suspense } from "react";
import { Page } from "@/components/layout/page";
import { Featured } from "@/components/home/featured";
import { Fields } from "@/components/home/fields";
import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import { TechMarquee } from "@/components/home/tech-marquee";
import { Cta } from "@/components/shared/cta";
import { Avatar } from "@/components/shared/portrait";
import { ResumeButton } from "@/components/shared/resume-button";

// Each Suspense boundary hydrates on its own, so startup never blocks input for long.
export default function Home() {
  return (
    <Page scene="symbols" aurora={false}>
      <Hero resume={<ResumeButton />} avatar={<Avatar />} />
      <Stats />
      <Suspense><Fields /></Suspense>
      <Suspense><Featured /></Suspense>
      <Suspense><TechMarquee /></Suspense>
      <Suspense><Cta /></Suspense>
    </Page>
  );
}
