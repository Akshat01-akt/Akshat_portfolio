import Image from "next/image";
import { profile } from "@data/portfolio";
import { TiltCard } from "@/components/motion/tilt-card";
import { BrandIcon } from "./icons";

const chips = [
  { name: "Flutter", at: "-left-3 top-[12%] md:-left-8" },
  { name: "Python", at: "-right-2 top-[34%] md:-right-6" },
  { name: "FastAPI", at: "-left-2 bottom-[24%] md:-left-6" },
  { name: "LangChain", at: "-right-2 -bottom-4 md:-right-4" },
];

/** Photo with a turning gradient ring and the tools floating around it. */
export function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-80">
      <TiltCard className="rounded-3xl border-0" max={9}>
        <div className="ring-spin rounded-3xl p-1"><div className="sheen overflow-hidden rounded-[1.75rem]">
          <Image src={profile.photoUrl} alt={`Portrait of ${profile.name}`} width={612} height={765} sizes="20rem" loading="eager" className="aspect-4/5 w-full object-cover transition-transform duration-700 ease-out-expo hover:scale-105" />
        </div></div>
      </TiltCard>
      <ul aria-hidden>
        {chips.map((c, i) => (
          <li key={c.name} style={{ "--i": i } as React.CSSProperties} className={`bob absolute flex items-center gap-2 rounded-xl border bg-popover px-3 py-2 text-sm font-semibold shadow-[0_10px_30px_-12px_rgb(0_0_0/.5)] ${c.at}`}>
            <BrandIcon name={c.name} className="size-4 text-violet" />{c.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Small round version for the hero and the contact page. */
export function Avatar({ className = "size-12", sizes = "48px" }: { className?: string; sizes?: string }) {
  if (!profile.photoUrl) return null;
  return (
    <span className={`ring-spin block shrink-0 rounded-full p-0.5 ${className}`}>
      <Image src={profile.photoUrl} alt="" width={612} height={765} sizes={sizes} className="size-full rounded-full object-cover object-[50%_35%]" />
    </span>
  );
}
