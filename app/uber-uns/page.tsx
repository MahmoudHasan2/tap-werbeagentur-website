import type { Metadata } from "next";
import { IMG, z } from "@/lib/content";
import { CropMarks, Register, Reveal } from "@/components/print";
import { Container, CtaBand, PageHead, Standort } from "@/components/sections";

export const metadata: Metadata = { title: "Über uns" };

export default function UberUnsPage() {
  return (
    <>
      <PageHead page="Über uns" title="Über uns" />

      <section className="pb-20 lg:pb-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal image className="crop mx-7 sm:mx-9 lg:mx-0">
              <CropMarks />
              <img
                src={z(IMG.uberUns, 1024, 1180)}
                alt="Eine Mitarbeiterin arbeitet an großen Buchstaben – Schwarz-Weiß-Aufnahme"
                className="notch-bl aspect-[13/15] w-full object-cover grayscale-0 [--notch:48px]"
              />
            </Reveal>
          </div>

          <div>
            <Reveal className="prose-tap text-lg text-ink-soft">
              <p className="display-wide !text-[clamp(1.5rem,2.6vw,2.2rem)] !leading-tight text-ink">
                Wir sind <strong>TAP Werbeagentur</strong> – eine kreative Manufaktur, in der <span className="text-magenta-deep">Licht, Design und Präzision</span> zu einer Einheit verschmelzen.
              </p>
              <p>
                In unserer Werkstatt verbinden wir modernste Technologie mit echter Handwerkskunst. CNC-, Laser- und Latex-Drucksysteme arbeiten im Einklang mit Menschen, die für jedes Detail brennen.
              </p>
              <p>
                Wir gestalten <strong>Leuchtbuchstaben</strong>, <strong>Neon Signs</strong> und <strong>Drucklösungen</strong>, die Marken nicht nur sichtbar, sondern spürbar machen. Jedes Projekt entsteht mit dem Anspruch, Ästhetik, Funktion und Emotion in perfekter Balance zu vereinen.
              </p>
            </Reveal>

            <Register as="p" className="display my-14 text-[clamp(2rem,4.4vw,3.6rem)]">
              Licht ist unser Material, Präzision unsere Sprache.
            </Register>

            <Reveal className="prose-tap text-lg text-ink-soft">
              <p>
                Ob 3D-Logo, Fassadenbeschriftung oder Corporate Design – jedes Werk trägt unsere Handschrift: klar, modern, langlebig.
              </p>
              <p>
                Wir glauben an Design, das reduziert und doch beeindruckend ist. An Marken, die nicht nur existieren, sondern leuchten.
              </p>
              <p className="!mt-10 border-t-2 border-ink pt-6 font-bold text-ink [font-stretch:110%]">
                TAP Werbeagentur – Wie machen deine Werbung.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <Standort className="border-t-2 border-ink" />
      <CtaBand />
    </>
  );
}
