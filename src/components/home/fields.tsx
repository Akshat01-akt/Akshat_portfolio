import { fields } from "@data/portfolio";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { SplitHeading } from "@/components/motion/split-heading";
import { AgentDemo } from "./agent-demo";
import { FlutterDemo } from "./flutter-demo";

const demo = { agentic: <AgentDemo />, flutter: <FlutterDemo /> };

export function Fields() {
  return (
    <section className="defer"><div className="shell pt-28 md:pt-36">
      <SplitHeading className="max-w-[18ch]">Two fields, and you can try both right here</SplitHeading>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {fields.map((f, i) => (
          <Reveal key={f.id} delay={i * 0.1}>
            <TiltCard max={0} className="flex h-full flex-col gap-6 rounded-3xl p-5 sm:p-8">
              <header className="grid gap-3 lg:min-h-[9.5rem] lg:content-start">
                <h3 className="text-2xl font-bold">{f.title}</h3>
                <p className="font-medium text-signal">{f.status}</p>
                <p className="text-lg text-muted-foreground">{f.pitch}</p>
              </header>
              <div className="flex-1">{demo[f.id]}</div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </div></section>
  );
}
