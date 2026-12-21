"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { whenSettled } from "@/lib/when-settled";
import { FieldLite } from "./field-lite";

const MorphField = dynamic(() => import("./morph-field"), { ssr: false });

type Mode = "pending" | "3d" | "lite" | "still";

/** Picks the lightest renderer that suits the device. */
export function HeroVisual({ shape }: { shape: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [running, setRunning] = useState(true);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 1024px) and (pointer: fine)");
    const hasWebgl = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };
    const pick = () => setMode(reduced.matches ? "still" : desktop.matches && hasWebgl() ? "3d" : "lite");
    // The 3D bundle never competes with first paint or the splash.
    const cancel = whenSettled(pick, 1500);
    reduced.addEventListener("change", pick);
    desktop.addEventListener("change", pick);
    const seen = new IntersectionObserver(([e]) => setRunning(e.isIntersecting));
    if (box.current) seen.observe(box.current);
    return () => {
      cancel();
      reduced.removeEventListener("change", pick);
      desktop.removeEventListener("change", pick);
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={box} data-hero-mode={mode} className="size-full">
      {mode === "3d" && <MorphField shape={shape} dark={resolvedTheme !== "light"} running={running} />}
      {(mode === "lite" || mode === "still") && <FieldLite shape={shape} still={mode === "still"} />}
    </div>
  );
}
