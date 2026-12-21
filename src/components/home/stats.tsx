import { stats } from "@data/portfolio";
import { Counter } from "@/components/motion/counter";

export function Stats() {
  return (
    <section aria-label="Numbers so far" className="border-y bg-card">
      <dl className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="stat flex flex-col-reverse justify-end gap-1">
            <dt className="text-muted-foreground">
              {s.label}
              {s.source && <span className="block font-medium text-foreground">{s.source}</span>}
            </dt>
            <dd className="font-heading text-[clamp(2.2rem,1.5rem+2.4vw,3.75rem)] leading-none font-extrabold tracking-tighter">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
