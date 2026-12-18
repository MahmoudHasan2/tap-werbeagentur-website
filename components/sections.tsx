import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Plus } from "lucide-react";
import { FAQ } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CropMarks, Register, Reveal, RegMark, Slug } from "@/components/print";

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10", className)}>{children}</div>;
}

/** Page opening: slug line, then the title printed into register inside crop marks. */
export function PageHead({
  page,
  title,
  lead,
  children,
}: {
  page: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="pt-10 sm:pt-14 lg:pt-20">
      <Container>
        <Slug page={page} />
        <div className="crop mx-7 mb-8 mt-12 sm:mx-9 lg:mt-16">
          <CropMarks />
          <Register as="h1" className="display text-[clamp(2.6rem,8.5vw,7.25rem)]">
            {title}
          </Register>
          {lead && (
            <Reveal as="p" delay={150} className="mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">
              {lead}
            </Reveal>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function Faq({ className }: { className?: string }) {
  return (
    <section className={cn("py-20 lg:py-32", className)}>
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <Register as="h2" className="display text-[clamp(2.2rem,5vw,4rem)]">
            Häufige Fragen
          </Register>
          <RegMark size={40} className="mt-10 hidden text-magenta lg:block" />
        </div>
        <div className="faq border-t-2 border-ink">
          {FAQ.map((item) => (
            <details key={item.q} className="group border-b border-rule">
              <summary className="flex items-center justify-between gap-6 py-6 text-lg font-bold transition-colors [font-stretch:108%] hover:text-magenta-deep sm:text-xl">
                {item.q}
                <span className="faq-icon grid size-9 shrink-0 place-items-center bg-tint text-ink group-hover:bg-magenta group-hover:text-white">
                  <Plus className="size-5" aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-[60ch] pb-7 pr-12 leading-relaxed text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

const SITES = [
  { title: "Adresse", address: "Glockenstraße 5, 30890 Barsinghausen" },
  { title: "Zweite Adresse", address: "Schillerstraße 60, 38440 Wolfsburg" },
];

export function Standort({ className }: { className?: string }) {
  return (
    <section className={cn("py-20 lg:py-28", className)}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <Register as="h2" className="display text-[clamp(2.2rem,5vw,4rem)]">
              Standort
            </Register>
            <Reveal as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Besuchen Sie uns in unserem modernen Büro, wo Kreativität und Technologie aufeinandertreffen, um beeindruckende Lichtdesigns zu schaffen.
            </Reveal>
          </div>
          <div className="grid gap-px bg-rule sm:grid-cols-2">
            {SITES.map((site, i) => (
              <Reveal key={site.title} delay={i * 120} className="bg-paper p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <MapPin className="size-5 text-magenta" aria-hidden="true" />
                  <h3 className="label text-ink">{site.title}</h3>
                </div>
                <p className="mt-4 text-xl font-bold leading-snug [font-stretch:110%]">{site.address}</p>
                <div className="mt-8 flex items-center gap-3">
                  <Clock className="size-5 text-magenta" aria-hidden="true" />
                  <h3 className="label text-ink">Öffnungszeiten</h3>
                </div>
                <p className="mt-3 font-semibold tabular">Mo - Fr: 09:00-18:00 Uhr</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The one closing block before the footer: title, short welcome line, one action.
 *  WhatsApp lives in the floating button, so it is not repeated here. */
export function CtaBand({ title = "Jetzt Anfragen" }: { title?: string }) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="crop mx-7 sm:mx-9">
          <CropMarks />
          <div className="flex flex-col gap-8 border-y-2 border-ink py-10 lg:flex-row lg:items-center lg:justify-between lg:py-14">
            <div>
              <Register as="p" hover className="display text-[clamp(2.6rem,8vw,7rem)]">
                {title}
              </Register>
              <p className="mt-4 max-w-xl text-lg text-ink-soft">
                Wir freuen uns auf Ihre Nachricht – erzählen Sie uns von Ihrem Projekt.
              </p>
            </div>
            <Link href="/kontakt" className="btn btn-primary self-start lg:self-center">
              Projekt anfragen <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Inline "Anfragen" link-button used inside content sections. */
export function Anfragen({ className }: { className?: string }) {
  return (
    <Link href="/kontakt" className={cn("btn btn-primary", className)}>
      Anfragen <ArrowUpRight className="size-4" aria-hidden="true" />
    </Link>
  );
}
