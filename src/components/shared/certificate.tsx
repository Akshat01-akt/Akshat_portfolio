"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { Presentation } from "@data/portfolio";
import { lockScroll } from "@/components/layout/smooth-scroll";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

/** Certificate thumbnail that opens full size. */
export function Certificate({ item }: { item: Presentation }) {
  const { src, alt, width, height } = item.certificate;
  return (
    <Dialog onOpenChange={lockScroll}>
      <DialogTrigger className="group block w-full rounded-xl text-left" aria-label="Enlarge the certificate">
        <span className="sheen block rounded-xl border-4 border-white/85 shadow-2xl transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:-rotate-1">
          <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 34rem, 90vw" className="h-auto w-full" />
        </span>
        <span className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          <Maximize2 className="size-4" aria-hidden /> View certificate
        </span>
      </DialogTrigger>
      <DialogContent className="max-w-[min(94vw,70rem)]! p-4">
        <DialogTitle className="pr-10">Certificate of Presentation</DialogTitle>
        <DialogDescription className="sr-only">{item.title}, {item.event}</DialogDescription>
        <Image src={src} alt={alt} width={width} height={height} sizes="94vw" className="mx-auto max-h-[78svh] w-auto rounded-lg object-contain" />
      </DialogContent>
    </Dialog>
  );
}
