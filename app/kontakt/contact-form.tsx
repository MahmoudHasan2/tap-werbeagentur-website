"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/content";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field =
  "peer w-full border-0 border-b-2 border-ink bg-transparent px-0 pb-3 pt-7 text-lg text-ink outline-none transition-colors placeholder:text-transparent focus:border-magenta aria-[invalid=true]:border-magenta-deep";
const label =
  "pointer-events-none absolute left-0 top-7 origin-left text-lg text-ink-soft transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-magenta-deep peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em]";

/** Opens the visitor's mail app with the message addressed to TAP. */
export function ContactForm() {
  const [errors, setErrors] = React.useState<Errors>({});
  const [sent, setSent] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next: Errors = {};
    if (!name) next.name = "Bitte geben Sie Ihren Namen ein.";
    if (!email) next.email = "Bitte geben Sie Ihre E-Mail-Adresse ein.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Diese E-Mail-Adresse ist unvollständig, z. B. name@firma.de.";
    if (!message) next.message = "Bitte schreiben Sie uns kurz, worum es geht.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Anfrage von ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-9">
      {(
        [
          { id: "name", text: "Ihr Name*", type: "text", auto: "name" },
          { id: "email", text: "Ihre E-Mail*", type: "email", auto: "email" },
        ] as const
      ).map((f) => (
        <div key={f.id}>
          <div className="relative">
            <input
              id={f.id}
              name={f.id}
              type={f.type}
              autoComplete={f.auto}
              placeholder={f.text}
              aria-invalid={!!errors[f.id]}
              aria-describedby={errors[f.id] ? `${f.id}-err` : undefined}
              className={field}
            />
            <label htmlFor={f.id} className={label}>
              {f.text}
            </label>
          </div>
          {errors[f.id] && (
            <p id={`${f.id}-err`} className="mt-2 text-sm font-semibold text-magenta-deep">
              {errors[f.id]}
            </p>
          )}
        </div>
      ))}
      <div>
        <div className="relative">
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Nachricht*"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-err" : undefined}
            className={cn(field, "resize-y")}
          />
          <label htmlFor="message" className={label}>
            Nachricht*
          </label>
        </div>
        {errors.message && (
          <p id="message-err" className="mt-2 text-sm font-semibold text-magenta-deep">
            {errors.message}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn-primary">
          Nachricht senden <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
        <p role="status" className="text-sm text-ink-soft">
          {sent ? `Ihr E-Mail-Programm wurde geöffnet. Falls nicht: ${CONTACT.email}` : ""}
        </p>
      </div>
    </form>
  );
}
