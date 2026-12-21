import { ViewTransition, type ReactNode } from "react";
import { Backdrop } from "@/components/backdrops/backdrop";
import type { SceneName } from "@/components/backdrops/scenes";

/** Wraps every page: route transition, the page's own animated background and the drifting aurora. */
export function Page({ children, scene, aurora = true }: { children: ReactNode; scene: SceneName; aurora?: boolean }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="content" tabIndex={-1} className="relative isolate flex-1 pt-16 outline-none">
        <Backdrop scene={scene} />
        {aurora && <div className="aurora" aria-hidden><i /><i /><i /></div>}
        {children}
      </main>
    </ViewTransition>
  );
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="shell grid gap-6 pt-20 pb-14 md:pt-28">
      <h1 className="display max-w-[16ch]">
        {title.split(" ").map((w, i) => (
          <span key={i} className="rise inline-block whitespace-pre" style={{ "--i": i } as React.CSSProperties}>
            {w}{" "}
          </span>
        ))}
      </h1>
      {children && <div className="rise lede" style={{ "--i": 4 } as React.CSSProperties}>{children}</div>}
    </div>
  );
}
