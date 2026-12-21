import { techMarquee } from "@data/portfolio";
import { BrandIcon } from "@/components/shared/icons";

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={`marquee ${reverse ? "reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1}>
          {items.map((t) => (
            <li key={t} className="group flex items-center gap-3 px-6 py-3 font-heading text-xl font-bold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground md:px-9 md:text-2xl">
              <BrandIcon name={t} className="size-7 transition-colors group-hover:text-violet" />
              {t}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function TechMarquee() {
  const half = Math.ceil(techMarquee.length / 2);
  return (
    <section aria-label="Technologies I use" className="defer mt-28 grid gap-2 border-y py-8 [contain-intrinsic-size:auto_12rem] md:mt-36">
      <Row items={techMarquee.slice(0, half)} />
      <Row items={techMarquee.slice(half)} reverse />
    </section>
  );
}
