"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Section heading whose words rise into place when scrolled into view.
 * GSAP is fetched only as a heading gets close, so it never slows first load.
 */
export function SplitHeading({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false, cleanup = () => {};

    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      const [{ gsap }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/SplitText")]);
      // Already on screen: leave it alone rather than hide something being read.
      if (gone || el.getBoundingClientRect().top < innerHeight * 0.9) return;
      gsap.registerPlugin(SplitText);
      const split = SplitText.create(el, { type: "lines,words", mask: "lines" });
      gsap.set(split.words, { yPercent: 110 });
      const seen = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        // Reverting at the end lets the heading wrap normally on resize.
        gsap.to(split.words, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: "expo.out", onComplete: () => split.revert() });
      }, { rootMargin: "0px 0px -10% 0px" });
      seen.observe(el);
      cleanup = () => { seen.disconnect(); gsap.killTweensOf(split.words); split.revert(); };
    }, { rootMargin: "0px 0px 500px 0px" });

    near.observe(el);
    return () => { gone = true; near.disconnect(); cleanup(); };
  }, []);

  return <h2 ref={ref} className={cn("title", className)}>{children}</h2>;
}
