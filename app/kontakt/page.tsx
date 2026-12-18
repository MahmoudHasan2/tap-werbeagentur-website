import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { CONTACT, IMG, z } from "@/lib/content";
import { CropMarks, Reveal } from "@/components/print";
import { Container, PageHead, Standort } from "@/components/sections";
import { WhatsappIcon } from "@/components/brand-icons";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Kontakt" };

export default function KontaktPage() {
  return (
    <>
      <PageHead page="Kontakt" title="Kontaktieren Sie uns" />

      <section className="pb-16 lg:pb-24">
        <Container className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal className="mx-7 sm:mx-9 lg:mx-9">
            <ContactForm />
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal image className="crop mx-7 sm:mx-9 lg:mx-0">
              <CropMarks />
              <img
                src={z(IMG.kontakt, 1200, 900)}
                alt="Kundenberaterin mit Headset lächelt im Büro"
                className="notch aspect-[4/3] w-full object-cover [--notch:40px]"
              />
            </Reveal>
            <Reveal as="p" className="display-wide mx-7 text-[clamp(1.4rem,2.4vw,2rem)] sm:mx-9 lg:mx-0">
              Wir freuen uns auf Ihre Anfrage und stehen Ihnen jederzeit zur Verfügung.
            </Reveal>
            <ul className="mx-7 grid gap-px bg-rule sm:mx-9 lg:mx-0">
              {[
                { href: `mailto:${CONTACT.email}`, text: CONTACT.email, Icon: Mail },
                { href: CONTACT.phoneHref, text: CONTACT.phone, Icon: Phone },
                { href: CONTACT.whatsapp, text: "WhatsApp", Icon: WhatsappIcon },
              ].map(({ href, text, Icon }) => (
                <li key={text} className="bg-paper">
                  <a href={href} className="group flex items-center gap-4 py-4 text-lg font-semibold transition-colors hover:text-magenta-deep">
                    <span className="grid size-11 place-items-center bg-ink text-white transition-colors group-hover:bg-magenta">
                      <Icon className="size-5" />
                    </span>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Standort className="border-t-2 border-ink" />
    </>
  );
}
