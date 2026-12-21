import { Mail, Phone } from "lucide-react";
import { profile } from "@data/portfolio";
import { Magnetic } from "@/components/motion/magnetic";
import { BrandIcon } from "./icons";

export function SocialLinks() {
  const links = [
    { label: "GitHub", href: profile.github, icon: <BrandIcon name="GitHub" className="size-5" /> },
    { label: "LinkedIn", href: profile.linkedin, icon: <BrandIcon name="LinkedIn" className="size-5" /> },
    { label: "Email", href: `mailto:${profile.email}`, icon: <Mail className="size-5" aria-hidden /> },
    ...(profile.phone ? [{ label: "Phone", href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`, icon: <Phone className="size-5" aria-hidden /> }] : []),
  ];
  return (
    <ul className="flex gap-2">
      {links.map((l) => (
        <li key={l.label}>
          <Magnetic>
            <a
              href={l.href}
              aria-label={l.label}
              {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              className="glass grid size-11 place-items-center rounded-xl text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-violet hover:text-foreground"
            >
              {l.icon}
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
