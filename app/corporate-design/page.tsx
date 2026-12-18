import type { Metadata } from "next";
import { ZoomParallax } from "@/components/ui/zoom-parallax";
import { IMG, UNSPLASH, unsplash, z } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Register, Reveal } from "@/components/print";
import { Anfragen, Container, CtaBand, PageHead } from "@/components/sections";

export const metadata: Metadata = { title: "Corporate Design" };

const PROJECTS = [
  {
    title: "Neon Kreationen",
    text: "Faszinierende Neonzeichen für jedes Unternehmen.",
    img: z(IMG.neonMagia, 1200, 860),
    alt: "Warmweißer Neon-Schriftzug „Magia“",
  },
  {
    title: "Spanntuch Systeme",
    text: "Kreative Bilder, die Marken zum Strahlen bringen.",
    img: unsplash(UNSPLASH.facade, 1000),
    alt: "A close-up of illuminated letters on a sleek facade.",
  },
  {
    title: "3D Logos",
    text: "Moderne Logos, die Eindruck hinterlassen.",
    img: z(IMG.logo3d, 1000, 1000),
    alt: "Goldenes 3D-Logo an der Wand eines Barbershops",
  },
  {
    title: "Drucktechnik",
    text: "Hochwertige Drucklösungen für Ihre Werbung.",
    img: z(IMG.crazyChicken, 1200, 860),
    alt: "Bedruckte und beleuchtete Schaufensterwerbung „Crazy Chicken“",
  },
];

export default function CorporateDesignPage() {
  return (
    <>
      <PageHead page="Corporate Design" title="Corporate Design – Identität, die wirkt" lead="Design ist keine Dekoration – es ist Identität." />

      <section className="pb-10 pt-6 lg:pb-16">
        <Container className="grid lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="prose-tap text-lg text-ink-soft lg:col-start-2">
            <p>
              Bei <strong>TAP Werbeagentur</strong> entwickeln wir <strong>Corporate Designs</strong>, die Marken Klarheit, Struktur und Wiedererkennung geben.
            </p>
            <p>
              Von der Logoentwicklung über Farbkonzepte, Typografie und Layoutsysteme bis hin zu vollständigen Markenauftritten – jedes Detail folgt einer Idee:
            </p>
            <p className="display-wide !mt-8 !mb-8 border-l-0 text-[clamp(1.6rem,2.8vw,2.4rem)] !leading-tight text-ink">
              Ihre Marke sichtbar und <span className="text-magenta-deep">unverwechselbar</span> zu machen.
            </p>
            <p>
              Wir gestalten visuelle Sprachen, die Emotionen wecken, Vertrauen schaffen und Haltung zeigen. Reduziert auf das Wesentliche, präzise in der Ausführung, stark in der Wirkung.
            </p>
            <p>
              Ob Start-up oder etabliertes Unternehmen – wir formen den visuellen Ausdruck Ihrer Marke, digital und analog.
            </p>
          </Reveal>
        </Container>
      </section>

      <ZoomParallax
        scrollLength={260}
        images={[
          { src: z(IMG.lichtdesign, 1600, 1100), alt: "Neon-Schriftzug „Lichtdesign“ auf einer Bühne" },
          { src: z(IMG.branding, 1200, 700), alt: "Markenauftritt auf Laptop, Tablet und Smartphone" },
          { src: z(IMG.neonMagia, 1000, 1000), alt: "Neon-Schriftzug „Magia“" },
          { src: unsplash(UNSPLASH.facade, 1000), alt: "A close-up of illuminated letters on a sleek facade." },
          { src: z(IMG.logo3d, 1000, 1000), alt: "3D-Logo in einem Barbershop" },
          { src: z(IMG.crazyChicken, 1000, 1000), alt: "Schaufensterwerbung „Crazy Chicken“" },
        ]}
      />

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-px bg-rule lg:grid-cols-2">
          {[
            {
              title: "Lichtdesign",
              text: "Wir gestalten beeindruckende, leuchtende Buchstaben, die Ihre Marke zum Strahlen bringen.",
              img: z(IMG.lichtdesign, 1024, 700),
              alt: "Neon-Schriftzug „Lichtdesign“",
            },
            {
              title: "Corporate Branding",
              text: "Ein umfassender Ansatz, um Ihr Unternehmensimage durch Licht und Design zu stärken.",
              img: z(IMG.branding, 1024, 700),
              alt: "Markenauftritt auf mehreren Geräten",
            },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 120} className="group bg-paper p-6 sm:p-10">
              <div className="notch overflow-hidden [--notch:28px]">
                <img src={f.img} alt={f.alt} className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
              <h3 className="display-wide mt-8 text-3xl sm:text-4xl">{f.title}</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{f.text}</p>
            </Reveal>
          ))}
          </div>
        </Container>
      </section>

      <section className="border-t-2 border-ink py-20 lg:py-32">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <Register as="h2" className="display text-[clamp(2.6rem,7vw,6rem)]">
              Projekte
            </Register>
            <Reveal as="p" className="max-w-md text-lg text-ink-soft lg:justify-self-end">
              Entdecken Sie unsere beeindruckenden Lichtdesign-Projekte.
            </Reveal>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-12">
            {PROJECTS.map((p, i) => (
              <Reveal
                key={p.title}
                delay={(i % 2) * 140}
                className={cn(
                  "group",
                  i === 0 && "md:col-span-7",
                  i === 1 && "md:col-span-5 md:mt-28",
                  i === 2 && "md:col-span-5",
                  i === 3 && "md:col-span-7 md:-mt-20",
                )}
              >
                <div className={cn("overflow-hidden [--notch:32px]", i % 2 ? "notch-bl" : "notch")}>
                  <img
                    src={p.img}
                    alt={p.alt}
                    className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", i === 2 || i === 1 ? "aspect-square" : "aspect-[7/5]")}
                    loading="lazy"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-6 border-t-2 border-ink pt-4">
                  <h3 className="display-wide text-2xl sm:text-3xl">{p.title}</h3>
                  <span className="mt-2 block size-3 shrink-0 bg-magenta transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                </div>
                <p className="mt-2 text-ink-soft">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <Anfragen />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
