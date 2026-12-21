"use client";

import { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Loader2 } from "lucide-react";
import { formspreeId, profile } from "@data/portfolio";
import { TiltCard } from "@/components/motion/tilt-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Fields = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "sent" | "failed" | "drafted";

const validate = (v: Fields) => {
  const e: Partial<Fields> = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters so I know how to help.";
  return e;
};

export function ContactForm() {
  const [values, setValues] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<Status>("idle");
  const trap = useRef<HTMLInputElement>(null), mail = useRef<HTMLAnchorElement>(null);

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${values.name.trim()}`)}&body=${encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)}`;

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return e.currentTarget.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
    // No sending service set up: hand the finished message to the visitor's own email app.
    if (!formspreeId) { mail.current?.click(); return setStatus("drafted"); }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, _gotcha: trap.current?.value }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const field = (name: keyof Fields) => ({
    id: name,
    name,
    value: values[name],
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [name]: e.target.value };
      setValues(next);
      // Once an error is showing, clear it as soon as it's fixed.
      if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
    },
  });
  const error = (name: keyof Fields) => errors[name] && (
    <m.p id={`${name}-error`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-destructive">{errors[name]}</m.p>
  );
  const box = "rounded-xl bg-background/60 px-4 text-base md:text-base";

  return (
    <TiltCard max={0} className="rounded-3xl p-6 sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <m.div key="sent" role="status" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="grid min-h-[26rem] place-content-center justify-items-center gap-4 text-center">
            <svg viewBox="0 0 80 80" className="size-28" fill="none" stroke="var(--signal)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <m.circle cx="40" cy="40" r="35" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
              <m.path d="M25 41 L36 52 L56 30" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55, duration: 0.4 }} />
            </svg>
            <h2 className="text-3xl font-bold">Message sent</h2>
            <p className="text-lg text-muted-foreground">Thanks, {values.name.trim().split(" ")[0]}. I&apos;ll reply to {values.email}.</p>
            <Button variant="outline" size="lg" onClick={() => { setValues({ name: "", email: "", message: "" }); setStatus("idle"); }}>Write another message</Button>
          </m.div>
        ) : (
          <m.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0, y: -20 }} className="grid gap-6">
            <div className="grid gap-2"><label htmlFor="name" className="font-medium">Name</label><Input {...field("name")} autoComplete="name" className={`h-12 ${box}`} />{error("name")}</div>
            <div className="grid gap-2"><label htmlFor="email" className="font-medium">Email</label><Input {...field("email")} type="email" autoComplete="email" className={`h-12 ${box}`} />{error("email")}</div>
            <div className="grid gap-2"><label htmlFor="message" className="font-medium">Message</label><Textarea {...field("message")} rows={6} className={`min-h-40 py-3 ${box}`} />{error("message")}</div>
            <input ref={trap} name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <Button type="submit" size="lg" disabled={status === "sending"} className="justify-self-start">
              {status === "sending" && <Loader2 className="animate-spin" aria-hidden />}{status === "sending" ? "Sending" : formspreeId ? "Send message" : "Send by email"}
            </Button>
            <a ref={mail} href={mailto} hidden>Email</a>
            <div role="alert" className="empty:hidden">
              {status === "failed" && <p>Your message didn&apos;t go through. Try again, or <a href={mailto} className="font-medium underline underline-offset-4">send it by email</a>.</p>}
              {status === "drafted" && <p>Your message is ready in your email app. Press send there to finish. If nothing opened, write to <a href={mailto} className="font-medium break-words underline underline-offset-4">{profile.email}</a>.</p>}
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </TiltCard>
  );
}
