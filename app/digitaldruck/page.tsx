import type { Metadata } from "next";
import { IMG, z } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CropMarks, Register, Reveal, RegMark } from "@/components/print";
import { Anfragen, Container, CtaBand, Faq, PageHead } from "@/components/sections";

export const metadata: Metadata = { title: "Digitaldruck" };

const SHEETS = [
  {
    title: "Polymerfolien",
    img: z(IMG.polymer, 1440, 1000),
    alt: "Rolle mit farbig bedruckter Polymerfolie am Drucker",
    body: (
      <p>
        Unsere <strong>Polymer- und Hochleistungsfolien</strong> vereinen Ästhetik, Haltbarkeit und Präzision. Sie haften auf Glas, Metall, Kunststoff oder Wänden – perfekt zugeschnitten auf Ihr Projekt.
      </p>
    ),
  },
  {
    title: "Leuchtkasten-Folie",
    img: z(IMG.lightboxes, 1440, 1000),
    alt: "Hinterleuchtete Leuchtkästen mit Logo",
    body: (
      <p>
        Leuchtkasten-Folien sorgen für brillante Farben und gleichmäßige Lichtverteilung. Ideal für <strong>Backlight-Werbung, Displays und Leuchtkästen</strong>
      </p>
    ),
  },
  {
    title: "Plottfolien",
    img: z(IMG.plotter, 1440, 1000),
    alt: "Schneideplotter verarbeitet glänzende Folie",
    body: (
      <p>
        Unsere <strong>Plottfolien</strong> eignen sich perfekt für Schriftzüge, Logos und Formen, die auf Glas, Fahrzeugen oder Fassaden auffallen sollen.
      </p>
    ),
  },
];

export default function DigitaldruckPage() {
  return (
    <>
      <PageHead
        page="Digitaldruck"
        title="Digitaldruck"
        lead={
          <>
            Unser <strong className="text-ink">Digitaldruck</strong> verbindet neueste Technologie mit kreativem Design. Jedes Motiv wird in gestochen scharfer Auflösung, satten Farben und perfekter Detailtiefe gedruckt.
          </>
        }
      />

      <section className="pb-16 pt-6 lg:pb-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-0">
          <div className="hidden items-start lg:flex">
            <div className="flex gap-1.5" aria-hidden="true">
              {["bg-cyan", "bg-magenta", "bg-yellow", "bg-ink"].map((c, i) => (
                <Reveal key={c} delay={i * 120} className={cn("h-28 w-10", c)}>
                  <span />
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="prose-tap text-lg text-ink-soft">
            <p>
              Ob <strong>Acryl, Vinyl, Papier oder Textil</strong> – wir drucken auf nahezu jedem Material. Mit modernsten <strong>UV- und Großformatdrucksystemen</strong> entstehen Ergebnisse, die nicht nur überzeugen, sondern begeistern.
            </p>
            <p>
              Ideal für <strong>Schaufenster, Banner, Plakate, Fahrzeugbeschriftung oder Innenräume</strong>. Jeder Druck wird exakt auf Ihr Corporate Design abgestimmt – farbtreu, langlebig und wetterbeständig.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Material sheets stack on top of each other while scrolling, like prints off the press */}
      <section className="pb-10">
        <Container>
          {SHEETS.map((s, i) => (
            <article
              key={s.title}
              className="sticky mb-10 lg:mb-16"
              style={{ top: `${96 + i * 28}px` }}
            >
              <div className="crop mx-7 sm:mx-9">
                <CropMarks />
                <div className="grid border-2 border-ink bg-paper shadow-[0_-12px_40px_-24px_rgba(16,17,13,0.45)] lg:grid-cols-[1fr_1.15fr]">
                  <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
                    <div className="flex items-center justify-between">
                      <span className="flex gap-1" aria-hidden="true">
                        <i className="block size-2.5 bg-cyan" />
                        <i className="block size-2.5 bg-magenta" />
                        <i className="block size-2.5 bg-yellow" />
                        <i className="block size-2.5 bg-ink" />
                      </span>
                      <RegMark size={20} />
                    </div>
                    <div>
                      <Register as="h2" className="display text-[clamp(2rem,4.4vw,3.75rem)]">
                        {s.title}
                      </Register>
                      <div className="prose-tap mt-6 text-lg text-ink-soft">{s.body}</div>
                    </div>
                  </div>
                  <img src={s.img} alt={s.alt} className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[460px]" loading="lazy" />
                </div>
              </div>
            </article>
          ))}
          <div className="mx-7 sm:mx-9">
            <Anfragen />
          </div>
        </Container>
      </section>

      <Faq className="border-t border-rule" />
      <CtaBand />
    </>
  );
}
