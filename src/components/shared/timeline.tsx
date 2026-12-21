"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Vertical line that draws itself with the scroll and lights each stop it passes. */
export function Timeline({ children }: { children: React.ReactNode[] }) {
  const root = useRef<HTMLOListElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-line]", {
        scaleY: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 65%", end: "bottom 65%", scrub: 0.5 },
      });
      gsap.utils.toArray<HTMLElement>("[data-stop]").forEach((stop) => {
        const scrollTrigger = { trigger: stop, start: "top 68%", toggleActions: "play none none none" };
        gsap.from(stop.querySelector("[data-dot]"), { scale: 0, duration: 0.6, ease: "back.out(2.5)", scrollTrigger });
        gsap.from(stop.querySelector("[data-body]"), { opacity: 0, x: 36, duration: 0.7, ease: "expo.out", scrollTrigger });
      });
    });
  }, { scope: root });

  return (
    <ol ref={root} className="relative">
      <li aria-hidden className="absolute top-3 bottom-0 left-[9px] w-0.5 bg-input">
        <span data-line className="block h-full origin-top bg-linear-to-b from-blue via-violet to-signal" />
      </li>
      {children.map((child, i) => (
        <li key={i} data-stop className="relative pb-16 pl-11 last:pb-4 md:pl-16">
          <span data-dot aria-hidden className="absolute top-2 left-0 size-5 rounded-full border-4 border-background bg-violet shadow-[0_0_18px_var(--violet)]" />
          <div data-body>{child}</div>
        </li>
      ))}
    </ol>
  );
}
