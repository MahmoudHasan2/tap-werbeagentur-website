import type { Metadata } from "next";
import { IMG, z } from "@/lib/content";
import { Register, Reveal } from "@/components/print";
import { Anfragen, Container, CtaBand, Faq, PageHead } from "@/components/sections";
import { Feature } from "@/components/feature";
import { WerbetechnikGallery } from "./gallery";

export const metadata: Metadata = { title: "Werbetechnik" };

export default function WerbetechnikPage() {
  return (
    <>
      <PageHead
        page="Werbetechnik"
        title="Made in Germany"
        lead={
          <>
            Wir sind keine klassische Werbeagentur. Wir sind eine <strong className="text-ink">Manufaktur für Werbetechnik</strong>.
          </>
        }
      />

      <section className="pb-20 pt-6 lg:pb-28">
        <Container className="grid lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="prose-tap text-lg text-ink-soft lg:col-start-2">
            <p>
              In unserer Werkstatt verbinden wir Technologie mit Handarbeit. Laser, CNC, UV-Druck, Acryl- und Metallverarbeitung – alles unter einem Dach. Unsere Maschinen arbeiten präzise, aber unsere Ideen entstehen aus Leidenschaft.
            </p>
            <p>
              Wir glauben an Design, das berührt. An Marken, die nicht nur gesehen, sondern erlebt werden. Deshalb denken wir jedes Projekt von innen nach außen – vom ersten Entwurf bis zur finalen Montage.
            </p>
            <p>
              Jede Linie, jeder Glanzpunkt, jedes Material erzählt eine Geschichte. So entstehen Werke, die Emotionen wecken – nicht nur Aufmerksamkeit.
            </p>
          </Reveal>
        </Container>
      </section>

      <WerbetechnikGallery />

      <Feature title="3D Druck" img={z(IMG.druck3d, 1440, 1080)} alt="3D-Drucker fertigt einen weißen Buchstaben „C“">
        <p>
          Mit modernster <strong>3D-Drucktechnologie</strong> verwandeln wir digitale Entwürfe in reale Objekte – präzise, detailreich und individuell.
        </p>
        <p>
          Ideal für <strong>Prototypen, Logos, Schriftzüge und Leuchtbuchstaben-Komponenten</strong>.
        </p>
        <p>
          Wir nutzen unterschiedliche Verfahren – <strong>FDM, SLA und SLS</strong> – je nach gewünschter Struktur, Stabilität und Oberflächenqualität. Materialien wie <strong>PLA, Acryl oder Harz</strong> sorgen für Leichtigkeit und Haltbarkeit.
        </p>
        <p>
          Der 3D-Druck erlaubt Designs, die mit klassischer Fertigung kaum möglich sind. Er spart Zeit, minimiert Abfall und eröffnet völlig neue kreative Freiheiten.
        </p>
        <p>
          Nach dem Druck veredeln wir jedes Teil durch Schleifen, Lackierung oder Klarbeschichtung, bis Oberfläche, Farbe und Lichtdurchlass perfekt harmonieren.
        </p>
        <p>
          Ob filigrane Buchstaben, Montageschablonen oder komplexe 3D-Logos – unsere Technik liefert Präzision in jeder Dimension.
        </p>
      </Feature>

      {/* Leuchtbuchstaben: the day/night line gets its own sheet */}
      <section className="border-y-2 border-ink py-20 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <Register as="h2" className="display text-[clamp(2.4rem,6vw,5.5rem)]">
              Leuchtbuchstaben
            </Register>
            <Reveal as="p" className="display-wide mt-8 text-[clamp(1.6rem,3vw,2.6rem)]">
              Machen Sie Ihre Marke sichtbar
            </Reveal>
            <Reveal as="p" delay={200} className="display-wide text-[clamp(1.6rem,3vw,2.6rem)] text-magenta-deep">
              Tag und Nacht
            </Reveal>
            <Reveal image className="mt-12">
              <img
                src={z(IMG.leuchtbuchstaben, 1440, 900)}
                alt="Magentafarben hinterleuchtete Leuchtbuchstaben"
                className="notch aspect-[16/10] w-full object-cover [--notch:40px]"
                loading="lazy"
              />
            </Reveal>
          </div>
          <Reveal className="prose-tap self-center text-lg text-ink-soft">
            <p>Leuchtbuchstaben sind mehr als nur Werbung – sie sind das Gesicht einer Marke.</p>
            <p>
              In einer Welt voller visueller Eindrücke entscheidet Licht über Wahrnehmung. Professionell gestaltete <strong>LED-Leuchtbuchstaben</strong> machen ein Unternehmen nicht nur sichtbar, sondern schaffen <strong>Vertrauen, Wiedererkennung und ein hochwertiges Markenbild</strong>.
            </p>
            <p>
              Durch gezielte Lichtführung, klare Typografie und moderne Materialien entsteht eine einzigartige Kombination aus <strong>Design und Funktion</strong>.
            </p>
            <p>
              Ob an Fassaden, Eingängen oder im Innenraum – Leuchtbuchstaben wirken Tag und Nacht. Sie ziehen Blicke an, erzeugen Emotion und stärken die visuelle Identität jeder Marke.
            </p>
            <p>
              Unternehmen, die in hochwertige Lichtwerbung investieren, signalisieren <strong>Professionalität, Beständigkeit und Qualität</strong> – Werte, die Kunden unmittelbar wahrnehmen.
            </p>
            <div className="mt-10">
              <Anfragen />
            </div>
          </Reveal>
        </Container>
      </section>

      <Feature
        flip
        title="Firmenschilder"
        img={z(IMG.lightboxes, 1440, 1080)}
        alt="Beleuchtete Firmenschilder mit Logo an einer Fassade"
        action={<Anfragen />}
      >
        <p>
          Unsere <strong>Firmenschilder</strong> verbinden Design, Präzision und Langlebigkeit. Ob aus <strong>Acryl, Aluminium, Dibond oder Glas</strong>
        </p>
        <p>Ein Firmenschild ist mehr als ein Name an der Wand.</p>
        <p>
          Es ist das erste, was Kunden sehen – der Moment, in dem Design, Material und Licht zu einer Botschaft verschmelzen. gestalten wir <strong>Firmenschilder</strong>, die durch Präzision, Haptik und visuelle Ruhe überzeugen.
        </p>
        <p>
          Jedes Schild wird individuell entwickelt – aus Materialien wie <strong>Acryl, Aluminium, Edelstahl oder Glas</strong>, kombiniert mit modernster CNC- und Lasertechnik.
        </p>
        <p>
          Auf Wunsch integrieren wir <strong>LED-Systeme</strong>, die subtile Akzente setzen und Ihrem Logo Tiefe verleihen, ohne aufdringlich zu wirken.
        </p>
        <p>Ob im Eingangsbereich, an der Fassade oder im Showroom – jedes Schild wird zum Statement: ruhig, präzise, hochwertig.</p>
      </Feature>

      <section className="py-16 lg:py-24">
        <Container>
          <p className="label text-ink-soft">Unsere Philosophie:</p>
          <Register as="p" className="display mt-4 text-[clamp(2.6rem,8vw,7.5rem)]">
            Weniger Show. Mehr Wirkung.
          </Register>
        </Container>
      </section>

      <Faq className="border-t border-rule" />
      <CtaBand />
    </>
  );
}
