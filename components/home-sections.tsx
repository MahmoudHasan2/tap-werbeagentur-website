"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { IMG, z } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CountUp, CropMarks, Register, Reveal, RegMark, Slug } from "@/components/print";
import { Container } from "@/components/sections";
import { CardFanCarousel } from "@/components/ui/card-fan-carousel";

/** Full-bleed studio photo with parallax and the rating card printed on top. */
export function StudioBand() {
  const ref = React.useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.08, 1.18]);

  return (
    <section ref={ref} className="relative mt-10 h-[78svh] min-h-[520px] overflow-hidden bg-ink">
      <motion.img
        src={z(IMG.studio, 1920)}
        alt="TAP Leuchtbuchstaben in der Werkstatt mit CNC-Maschinen und Neonlicht"
        style={reduce ? undefined : { y, scale }}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
      <Container className="relative flex h-full items-end pb-10 sm:pb-14">
        <Reveal className="notch w-full max-w-sm bg-white p-6 text-ink [--notch:22px] sm:p-8">
          <div className="flex items-center justify-between">
            <span className="label text-magenta-deep">Unsere Werkstatt</span>
            <RegMark size={18} />
          </div>
          <p className="display-wide mt-5 text-2xl">Planung, Fertigung und Montage aus einer Hand.</p>
          <p className="mt-3 text-ink-soft">Vom ersten Entwurf bis zum fertig montierten Schild – alles entsteht bei uns in Barsinghausen.</p>
        </Reveal>
      </Container>
    </section>
  );
}

/** About: the workshop photo cut in, two figures set like large type. */
export function AboutFigures() {
  return (
    <section className="py-20 lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <Reveal image className="crop mx-7 sm:mx-9 lg:mx-0">
          <CropMarks />
          <img
            src={z(IMG.lichtHandwerk, 1440, 960)}
            alt="Hände montieren die Leuchtbuchstaben „Licht Handwerk“ auf dem Werktisch"
            className="notch-bl aspect-[3/2] w-full object-cover [--notch:40px]"
            loading="lazy"
          />
        </Reveal>
        <div className="grid gap-12">
          {[
            { n: "150+", label: "Kreativität und Präzision" },
            { n: "15", label: "Erfahrung zählt" },
          ].map((f, i) => (
            <Reveal key={f.n} delay={i * 150} className="border-t-2 border-ink pt-5">
              <h3 className="display text-[clamp(4.5rem,11vw,9rem)] text-ink">
                <CountUp value={f.n} />
              </h3>
              <p className="mt-3 flex items-center gap-3 text-lg font-bold [font-stretch:110%]">
                <span className="block h-[3px] w-8 bg-magenta" aria-hidden="true" />
                {f.label}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

// Same four services, same order and same pages as the main menu.
const SERVICES = [
  {
    title: "Corporate Design",
    text: "Logo, Farben, Schriften und Geschäftsausstattung – ein einheitlicher Auftritt, der Ihre Identität klar kommuniziert.",
    img: IMG.corporateDesign,
    alt: "Corporate-Design-Entwürfe mit Logo und Farbsystem",
    href: "/corporate-design",
  },
  {
    title: "Werbetechnik",
    text: "Leuchtbuchstaben, Firmenschilder, Leuchtkästen und Digital Displays – gefertigt in unserer Werkstatt und vor Ort montiert.",
    img: IMG.leuchtbuchstaben,
    alt: "Beleuchtete 3D-Leuchtbuchstaben an einer Fassade",
    href: "/werbetechnik",
  },
  {
    title: "Digitaldruck",
    text: "Modernste Drucktechnologie mit einem Auge für Design und Qualität – von Bannern und Planen bis zu Folien und Aufklebern.",
    img: IMG.digitaldruckPrinter,
    alt: "Großformatdrucker druckt ein farbiges Motiv",
    href: "/digitaldruck",
  },
  {
    title: "Textildruck",
    text: "T-Shirts, Polos, Pullover, Caps und Schürzen mit Ihrem Logo – bedruckt oder bestickt, für Team und Werbung.",
    img: IMG.dtf,
    alt: "Textildruck: bedruckte Kleidung mit Firmenlogo",
    href: "/textildruck",
  },
];

/** Services as a press proof: list on the left, the plate for the hovered row on the right. */
export function Services() {
  const [active, setActive] = React.useState(0);
  return (
    <section id="leistungen" className="scroll-mt-24 bg-paper py-20 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Register as="h2" className="display text-[clamp(2.4rem,6vw,5.25rem)]">
            Unsere Dienstleistungen
          </Register>
          <Reveal as="p" className="max-w-md text-lg leading-relaxed text-ink-soft lg:justify-self-end">
            Entdecken Sie unsere kreativen Lösungen für beeindruckende Lichtdesigns und Markenpräsentationen.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <ol className="border-t-2 border-ink">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="border-b border-rule">
                <Link
                  href={s.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-5 py-7 sm:gap-x-8"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-3 block h-[3px] w-6 transition-all duration-500 sm:w-10",
                      active === i ? "bg-magenta sm:w-16" : "bg-rule",
                    )}
                  />
                  <span>
                    <span
                      className={cn(
                        "display-wide block text-[clamp(1.6rem,3.4vw,2.75rem)] transition-colors",
                        active === i ? "text-ink" : "text-ink/45 group-hover:text-ink",
                      )}
                    >
                      {s.title}
                    </span>
                    <span className="mt-3 block max-w-md leading-relaxed text-ink-soft">{s.text}</span>
                    {/* Phone: the plate sits under its row */}
                    <img
                      src={z(s.img, 768, 525)}
                      alt={s.alt}
                      className="notch mt-5 aspect-[3/2] w-full object-cover [--notch:24px] lg:hidden"
                      loading="lazy"
                    />
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className={cn(
                      "mt-2 size-6 transition-all duration-500",
                      active === i ? "translate-x-0 text-magenta" : "-translate-x-2 text-ink/30",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ol>

          {/* Desktop: one plate, swapped by wiping the next in */}
          <div className="crop sticky top-32 hidden self-start lg:block">
            <CropMarks />
            <div className="notch relative aspect-[4/5] overflow-hidden bg-ink [--notch:48px]">
              {SERVICES.map((s, i) => (
                <img
                  key={s.title}
                  src={z(s.img, 1024, 1280)}
                  alt={active === i ? s.alt : ""}
                  aria-hidden={active !== i}
                  className="absolute inset-0 h-full w-full object-cover transition-[clip-path,transform] duration-[900ms] [transition-timing-function:var(--ease-out)]"
                  style={{
                    clipPath: active === i ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
                    transform: active === i ? "scale(1)" : "scale(1.08)",
                    zIndex: active === i ? 2 : 1,
                  }}
                  loading="lazy"
                />
              ))}
              <span className="label absolute bottom-5 left-5 z-10 bg-white px-3 py-2 text-ink">
                {SERVICES[active].title}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Team photo band with the Anfragen action. */
export function TeamBand() {
  return (
    <section className="py-10 lg:py-16">
      <Container>
        <div className="grid overflow-hidden border-2 border-ink lg:grid-cols-[1.3fr_1fr]">
          <Reveal image>
            <img
              src={z(IMG.teamLightbox, 1440, 1000)}
              alt="Das TAP-Team prüft einen beleuchteten Leuchtkasten in der Werkstatt"
              className="h-full max-h-[620px] w-full object-cover"
              loading="lazy"
            />
          </Reveal>
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
            <RegMark size={30} className="text-magenta" />
            <div>
              <p className="display-wide text-[clamp(1.8rem,3.2vw,2.8rem)]">
                Licht ist unser Material, Präzision unsere Sprache.
              </p>
              <Link href="/uber-uns" className="ink-link mt-8 inline-flex items-center gap-2 font-bold">
                Mehr über uns <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export type GalleryItem = { cat: string; imgUrl: string; alt: string };

/** Gallery sorted by service: filter chips above the card fan. */
export function GallerySection({ items }: { items: GalleryItem[] }) {
  const cats = ["Alle", ...Array.from(new Set(items.map((i) => i.cat)))];
  const [cat, setCat] = React.useState("Alle");
  const shown = cat === "Alle" ? items : items.filter((i) => i.cat === cat);
  return (
    <section className="overflow-hidden py-20 lg:py-32">
      <Container>
        <Slug page="Galerie" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-end">
          <Register as="h2" className="display text-[clamp(2.6rem,7vw,6rem)]">
            Galerie
          </Register>
          <Reveal as="p" className="max-w-md text-lg text-ink-soft lg:justify-self-end">
            Ausgewählte Projekte aus unserer Werkstatt – sortiert nach Leistung.
          </Reveal>
        </div>
        <div role="group" aria-label="Galerie filtern" className="mt-10 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                "label border-2 border-ink px-4 py-2.5 transition-colors",
                cat === c ? "bg-ink text-white" : "bg-paper text-ink hover:bg-ink hover:text-white",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </Container>
      <div className="mt-6">
        <CardFanCarousel key={cat} cards={shown} />
      </div>
    </section>
  );
}
