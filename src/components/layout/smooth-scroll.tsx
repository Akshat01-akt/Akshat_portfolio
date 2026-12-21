"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

let lenis: Lenis | null = null;
/** Call while a dialog is open so the page behind it stays still. */
export const lockScroll = (locked: boolean) => (locked ? lenis?.stop() : lenis?.start());

export function SmoothScroll() {
  const pathname = usePathname();
  const viaHistory = useRef(false);

  useEffect(() => {
    // Touch devices already scroll smoothly, so Lenis is fetched only for a mouse.
    const wanted = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let gone = false;
    const sync = async () => {
      lenis?.destroy();
      lenis = null;
      if (!wanted.matches) return;
      const { default: Lenis } = await import("lenis");
      if (!gone && wanted.matches && !lenis) lenis = new Lenis({ lerp: 0.12, autoRaf: true });
    };
    const onPop = () => { viaHistory.current = true; };
    sync();
    wanted.addEventListener("change", sync);
    addEventListener("popstate", onPop);
    return () => {
      gone = true;
      wanted.removeEventListener("change", sync);
      removeEventListener("popstate", onPop);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    // Back and forward keep the browser's restored position.
    if (!viaHistory.current && !location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
    viaHistory.current = false;
  }, [pathname]);

  return null;
}
