import Link from "next/link";
import { profile } from "@data/portfolio";
import { SocialLinks } from "@/components/shared/social-links";
import { navLinks } from "./nav-links";

export function Footer() {
  return (
    <footer className="mt-28 border-t">
      <div className="shell flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
        <div className="grid gap-4">
          <p className="font-heading text-2xl font-bold tracking-tight">{profile.name}</p>
          <p className="text-muted-foreground">{profile.location}</p>
          <SocialLinks />
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="shell pb-10 text-sm text-muted-foreground">Built with Next.js</p>
    </footer>
  );
}
