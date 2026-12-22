import Image from "next/image";
import type { Project } from "@data/portfolio";
import { DemoCanvas } from "@/components/skills/demo-canvas";
import { cn } from "@/lib/utils";

/** Real app screens when there are some, otherwise the drawn animation. Decorative: the text beside it says the same. */
export function Cover({ project: p, full = false, className }: { project: Project; full?: boolean; className?: string }) {
  const shots = p.screenshots.slice(0, 3);
  // The phone fan only suits phone screens.
  if (shots.length < 3 || shots[0].width > shots[0].height) return <DemoCanvas name={p.cover} className={className} />;
  return (
    <div aria-hidden className={cn("fan", full ? "fan-full" : "aspect-video", className)}>
      {/* The first screen sits in the middle, on top. */}
      {[1, 0, 2].map((n, i) => (
        <span key={n} className="phone" style={{ "--n": i - 1 } as React.CSSProperties}>
          <Image src={shots[n].src} alt="" width={shots[n].width} height={shots[n].height} sizes={full ? "(min-width: 1024px) 15rem, 34vw" : "(min-width: 768px) 12rem, 32vw"} loading={full ? "eager" : "lazy"} />
        </span>
      ))}
    </div>
  );
}
