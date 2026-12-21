import Link from "next/link";
import { profile } from "@data/portfolio";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitHeading } from "@/components/motion/split-heading";

export function Cta() {
  return (
    <section className="defer"><div className="shell pt-28 md:pt-36">
      <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-(--grad-a) to-(--grad-b) px-6 py-16 text-white sm:px-14 sm:py-24">
        <div aria-hidden className="absolute -top-40 -right-24 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(79_227_208/.45),transparent)]" />
        <div aria-hidden className="cta-grid" />
        <SplitHeading className="max-w-[15ch]">Have an agent or an app in mind?</SplitHeading>
        <p className="mt-5 max-w-[48ch] text-lg text-white/90">Tell me what it should do and who it&apos;s for. I&apos;ll reply by email.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Magnetic><Button size="lg" className="bg-white bg-none text-[#1b1f4a] shadow-none hover:bg-white/90" asChild><Link href="/contact">Contact Me</Link></Button></Magnetic>
          <Magnetic><Button size="lg" variant="outline" className="border-white/50 bg-transparent text-white hover:border-white hover:bg-white/10" asChild><a href={`mailto:${profile.email}`}>Send an email</a></Button></Magnetic>
        </div>
      </div>
    </div></section>
  );
}
