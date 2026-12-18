import { ArcGalleryHero } from "@/components/ui/arc-gallery-hero";
import { IMG, z } from "@/lib/content";
import { Register } from "@/components/print";
import { CtaBand } from "@/components/sections";
import { AboutFigures, GallerySection, Services, StudioBand, TeamBand, type GalleryItem } from "@/components/home-sections";

const ARC = [
  IMG.leuchtbuchstabenAso,
  IMG.neonMagia,
  IMG.letters3d,
  IMG.crazyChicken,
  IMG.corporateDesign,
  IMG.lichtdesign,
  IMG.logo3d,
  IMG.digitalDisplay,
  IMG.leuchtbuchstaben,
  IMG.polo,
  IMG.lightboxes,
  IMG.druck3d,
].map((f) => z(f, 400, 400));

// Gallery: every photo once, German alt text, sorted into the four services of the menu.
const GALLERY: GalleryItem[] = [
  { cat: "Werbetechnik", imgUrl: z(IMG.letters3d, 768, 750), alt: "3D-Buchstaben vorher und nachher mit Hinterleuchtung" },
  { cat: "Werbetechnik", imgUrl: z(IMG.crazyChicken, 768, 750), alt: "Beleuchtete Schaufensterwerbung „Crazy Chicken“" },
  { cat: "Werbetechnik", imgUrl: z(IMG.logo3d, 768, 750), alt: "3D-Logo als Leuchtschild an der Fassade" },
  { cat: "Werbetechnik", imgUrl: z(IMG.lightboxes, 768, 750), alt: "Beleuchtete Leuchtkästen für Ladengeschäfte" },
  { cat: "Corporate Design", imgUrl: z(IMG.officeDesign, 768, 750), alt: "Gestaltung am Bildschirm im TAP-Büro" },
  { cat: "Corporate Design", imgUrl: z(IMG.branding, 768, 750), alt: "Markenauftritt mit Logo, Farben und Geschäftsausstattung" },
  { cat: "Digitaldruck", imgUrl: z(IMG.officePrinter, 768, 750), alt: "Großformatdrucker in der TAP-Werkstatt" },
  { cat: "Digitaldruck", imgUrl: z(IMG.officePlotter, 768, 750), alt: "Schneideplotter mit Folienrollen in der Werkstatt" },
  { cat: "Textildruck", imgUrl: z(IMG.heatPress, 768, 750), alt: "Transferpresse druckt ein Motiv auf Textil" },
  { cat: "Textildruck", imgUrl: z(IMG.tshirt, 768, 750), alt: "Bedrucktes T-Shirt mit Firmenlogo" },
  { cat: "Textildruck", imgUrl: z(IMG.cap, 768, 750), alt: "Bestickte Cap mit Logo" },
];

const STRIP = ["Corporate Design", "Werbetechnik", "Digitaldruck", "Textildruck"];

export default function Home() {
  return (
    <>
      <ArcGalleryHero
        images={ARC}
        startAngle={12}
        endAngle={168}
        radiusLg={470}
        radiusMd={340}
        radiusSm={160}
        cardSizeLg={118}
        cardSizeMd={100}
        cardSizeSm={56}
        title={
          <Register as="span" className="block">
            Ihre Marke. Unübersehbar.
          </Register>
        }
        description="Leuchtbuchstaben, Schilder, Digitaldruck, Textildruck und Corporate Design – wir planen, fertigen und montieren alles aus einer Hand, damit Ihr Unternehmen gesehen wird."
        primaryAction={{ label: "Projekt anfragen", href: "/kontakt" }}
        secondaryAction={{ label: "Unsere Leistungen", href: "#leistungen" }}
      />

      {/* The four services of the menu, once, no loop */}
      <div className="border-y-2 border-ink bg-paper py-4">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4">
          {STRIP.map((s) => (
            <li key={s} className="display-wide flex items-center gap-10 text-xl sm:text-2xl">
              {s}
              <span aria-hidden="true" className="block size-3 bg-magenta" />
            </li>
          ))}
        </ul>
      </div>

      <StudioBand />
      <AboutFigures />
      <Services />
      <TeamBand />

      <GallerySection items={GALLERY} />

      <CtaBand title="Jetzt Anfragen" />
    </>
  );
}
