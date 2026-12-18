import type { Metadata } from "next";
import { CONTACT, IMG, z } from "@/lib/content";
import { CropMarks, Reveal } from "@/components/print";
import { Container, PageHead } from "@/components/sections";

export const metadata: Metadata = { title: "Impressum" };

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-rule py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
      <h2 className="label pt-1 text-ink">{title}</h2>
      <div className="space-y-1 leading-relaxed text-ink-soft">{children}</div>
    </div>
  );
}

export default function ImpressumPage() {
  return (
    <>
      <PageHead page="Impressum" title="Impressum" lead="Angaben gemäß § 5 TMG:" />
      <section className="pb-24">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <Reveal className="mx-7 sm:mx-9">
            <Block title="Anschrift">
              <p className="font-semibold text-ink">Tap Werbeagentur</p>
              <p>Glockenstraße 5,</p>
              <p>30890 Barsinghausen</p>
              <p>Deutschland</p>
            </Block>
            <Block title="Kontakt:">
              <p>Telefon: +49 176 621 547 40</p>
              <p>Festnetz: 0511 - 213 448 99</p>
              <p>
                E-Mail:{" "}
                <a href={`mailto:${CONTACT.email}`} className="ink-link text-ink">
                  {CONTACT.email}
                </a>
              </p>
            </Block>
            <Block title="Umsatzsteuer-ID:">
              <p className="tabular">DE358345768</p>
            </Block>
            <Block title="Vertretungsberechtigte Person:">
              <p>Tarek Hassan</p>
            </Block>
            <Block title="Berufsbezeichnung:">
              <p>Druck- und Werbeagentur</p>
            </Block>
            <Block title="Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:">
              <p>Tarek Hassan</p>
              <p>Tap Werbeagentur</p>
              <p>Glockenstraße 5, 30890 Barsinghausen</p>
              <p>Deutschland</p>
            </Block>
            <Block title="Haftungsausschluss:">
              <div className="space-y-5">
                <div>
                  <h3 className="font-bold text-ink">Haftung für Inhalte</h3>
                  <p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.</p>
                </div>
                <div>
                  <h3 className="font-bold text-ink">Haftung für Links</h3>
                  <p>Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.</p>
                </div>
                <div>
                  <h3 className="font-bold text-ink">Urheberrecht</h3>
                  <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.</p>
                </div>
              </div>
            </Block>
          </Reveal>
          <div className="hidden lg:block">
            <Reveal image className="crop sticky top-32">
              <CropMarks />
              <img src={z(IMG.impressum, 1024, 1024)} alt="Bildschirm mit Impressum auf einem Schreibtisch" className="notch aspect-square w-full object-cover [--notch:40px]" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
