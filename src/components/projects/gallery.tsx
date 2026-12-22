"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Screenshot } from "@data/portfolio";
import { lockScroll } from "@/components/layout/smooth-scroll";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function Gallery({ shots }: { shots: Screenshot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const change = (i: number | null) => { setOpen(i); lockScroll(i !== null); };
  const move = (d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length));
  const shot = open === null ? null : shots[open];
  const wide = shots[0]?.width > shots[0]?.height;
  return (
    <>
      <ul className="-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pt-4 pb-8 [scrollbar-width:thin] lg:gap-6">
        {shots.map((s, i) => (
          <li key={s.src} className={wide ? "w-[19rem] flex-none snap-center sm:w-[32rem]" : "w-44 flex-none snap-center sm:w-[13rem]"}>
            <button onClick={(e) => { opener.current = e.currentTarget; change(i); }} aria-label={`Enlarge: ${s.caption}`} className="group block w-full text-center">
              <span className={`${wide ? "browser" : "phone"} sheen block transition-transform duration-500 ease-out-expo group-hover:-translate-y-2.5 ${wide ? "" : "group-hover:-rotate-1"}`}>
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes={wide ? "(min-width: 640px) 32rem, 19rem" : "13rem"} className={wide ? "aspect-[16/10] object-cover object-top" : undefined} />
              </span>
              <span className="mt-4 block text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={open !== null} onOpenChange={(o) => !o && change(null)}>
        <DialogContent
          className="max-w-[min(94vw,70rem)]! p-4"
          onCloseAutoFocus={(e) => { e.preventDefault(); opener.current?.focus(); }}
          onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
        >
          <DialogTitle className="pr-10">{shot?.caption}</DialogTitle>
          <DialogDescription className="sr-only">Use the arrow keys to move between screenshots.</DialogDescription>
          <AnimatePresence mode="wait">
            {shot && (
              <m.div key={shot.src} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }}>
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="94vw" loading="eager"
                  style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                  className={`mx-auto max-h-[76svh] rounded-xl object-contain ${wide ? "h-auto w-full" : "w-auto"}`} />
              </m.div>
            )}
          </AnimatePresence>
          {shots.length > 1 && (
            <div className="flex justify-center gap-2">
              <Button variant="outline" size="icon-lg" aria-label="Previous screenshot" onClick={() => move(-1)}><ChevronLeft /></Button>
              <Button variant="outline" size="icon-lg" aria-label="Next screenshot" onClick={() => move(1)}><ChevronRight /></Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
