import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@data/portfolio";
import { Page, PageHeader } from "@/components/layout/page";
import { ContactForm } from "@/components/shared/contact-form";
import { ResumeButton } from "@/components/shared/resume-button";
import { Avatar } from "@/components/shared/portrait";
import { SocialLinks } from "@/components/shared/social-links";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${profile.name} about agentic AI or Flutter work.` };

export default function Contact() {
  const link = "underline decoration-transparent underline-offset-4 transition-colors hover:decoration-violet";
  return (
    <Page scene="signal">
      <PageHeader title="Let's talk">Agents, apps, or something in between. Send a message or use any of the links.</PageHeader>
      <section className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20" aria-label="Contact options">
        <div className="grid content-start gap-8">
          <div className="flex items-center gap-4">
            <Avatar className="size-20" sizes="80px" />
            <div>
              <p className="font-heading text-2xl font-bold tracking-tight">{profile.name}</p>
              <p className="text-muted-foreground">{profile.roles.join(" and ")}</p>
            </div>
          </div>
          <ul className="grid gap-5 text-lg">
            <li className="flex items-center gap-3.5"><Mail className="size-5 shrink-0 text-violet" aria-hidden /><a href={`mailto:${profile.email}`} className={`${link} min-w-0 break-words`}>{profile.email}</a></li>
            {profile.phone && <li className="flex items-center gap-3.5"><Phone className="size-5 shrink-0 text-violet" aria-hidden /><a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className={link}>{profile.phone}</a></li>}
            <li className="flex items-center gap-3.5"><MapPin className="size-5 shrink-0 text-violet" aria-hidden />{profile.location}</li>
          </ul>
          <div className="flex flex-wrap items-center gap-3"><SocialLinks /><ResumeButton /></div>
        </div>
        <ContactForm />
      </section>
    </Page>
  );
}
