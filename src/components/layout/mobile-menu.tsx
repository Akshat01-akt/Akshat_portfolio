"use client";

import { useState } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SocialLinks } from "@/components/shared/social-links";
import { cn } from "@/lib/utils";
import { isActive, navLinks } from "./nav-links";
import { lockScroll } from "./smooth-scroll";

export function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const change = (next: boolean) => {
    setOpen(next);
    lockScroll(next);
  };
  return (
    <Sheet open={open} onOpenChange={change}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" aria-label="Open menu" className="md:hidden">
          <span aria-hidden className="grid w-5 gap-[5px]">
            <span className="h-0.5 rounded-full bg-current" />
            <span className="h-0.5 w-3/4 rounded-full bg-current" />
            <span className="h-0.5 rounded-full bg-current" />
          </span>
        </Button>
      </SheetTrigger>
      <SheetContent className="justify-between p-7 pt-20">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site pages and social links</SheetDescription>
        <nav aria-label="Mobile">
          <ul className="grid gap-1">
            {navLinks.map(({ href, label }, i) => (
              <m.li
                key={href}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 + i * 0.05, type: "spring", stiffness: 260, damping: 26 }}
              >
                <Link
                  href={href}
                  onClick={() => change(false)}
                  aria-current={isActive(href, pathname) ? "page" : undefined}
                  className={cn("block py-2.5 font-heading text-3xl font-bold tracking-tight", isActive(href, pathname) && "gradient-text")}
                >
                  {label}
                </Link>
              </m.li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </SheetContent>
    </Sheet>
  );
}
