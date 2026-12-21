"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as m from "motion/react-m";
import { profile } from "@data/portfolio";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";
import { isActive, navLinks } from "./nav-links";
import { ScrollProgress } from "./scroll-progress";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="fixed inset-x-0 top-0 z-50 border-b bg-background/75 backdrop-blur-xl"
    >
      <ScrollProgress />
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-heading text-lg font-bold tracking-tight">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex">
            {navLinks.map(({ href, label }) => {
              const active = isActive(href, pathname);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-lg px-3.5 py-2 text-[0.95rem] font-medium text-muted-foreground transition-colors hover:text-foreground",
                      active && "text-foreground",
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-lg bg-secondary"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <MobileMenu pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
