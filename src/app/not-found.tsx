import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { DemoCanvas } from "@/components/skills/demo-canvas";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page scene="rain">
      <section className="shell grid justify-items-center gap-6 py-14 text-center">
        <DemoCanvas name="lost" className="max-w-2xl" />
        <h1 className="title">The agent looked everywhere</h1>
        <p className="lede">This page doesn&apos;t exist, or it has moved. Here are two that do.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild><Link href="/">Go to Home</Link></Button>
          <Button size="lg" variant="outline" asChild><Link href="/projects">View Projects</Link></Button>
        </div>
      </section>
    </Page>
  );
}
