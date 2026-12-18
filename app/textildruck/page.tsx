import type { Metadata } from "next";
import { IMG, z } from "@/lib/content";
import { CropMarks, Register, Reveal, Slug } from "@/components/print";
import { Anfragen, Container, CtaBand, PageHead } from "@/components/sections";
import { Feature } from "@/components/feature";
import { ProductWheel } from "./wheel";

export const metadata: Metadata = { title: "Textildruck" };

export default function TextildruckPage() {
  return (
    <>
      <PageHead page="Textildruck" title="Textildruck" lead="Qualität, die man sieht – und fühlt" />

      <section className="pb-10">
        <Container>
          <Reveal image className="crop mx-7 sm:mx-9">
            <CropMarks />
            <img
              src={z(IMG.dtf, 1920, 900)}
              alt="DTF-Drucker überträgt ein farbiges Motiv auf Folie"
              className="notch aspect-[16/9] w-full object-cover [--notch:56px] lg:aspect-[21/9]"
            />
          </Reveal>
        </Container>
      </section>

      <Feature title="DTF" img={z(IMG.heatPress, 1440, 1080)} alt="Transferpresse überträgt ein DTF-Motiv unter Hitze auf Textil">
        <p>
          Der <strong>DTF-Druck (Direct-to-Film)</strong> ist eine moderne Drucktechnologie, die Motive mit höchster Farbbrillanz und Haltbarkeit auf nahezu jedes Textil bringt.
        </p>
        <p>
          Das Motiv wird zunächst spiegelverkehrt auf eine Spezialfolie gedruckt, anschließend mit Heißkleber beschichtet und unter Hitze auf das Gewebe übertragen.
        </p>
        <p>
          Das Ergebnis: <strong>brillante Farben, hohe Deckkraft und weiche Haptik</strong> – selbst auf dunklen Stoffen, Baumwolle, Polyester oder Mischgeweben.
        </p>
        <p>
          DTF kombiniert die Vorteile des Digitaldrucks mit der Flexibilität des Transferdrucks: Keine Vorbehandlung, keine Mindestmengen, perfekte Detaildarstellung.
        </p>
        <p>
          Ideal für <strong>Einzelstücke, Firmenkleidung, Merchandise oder Promotionartikel</strong>
        </p>
      </Feature>

      <Feature flip title="Flock- Flex Folie" img={z(IMG.flockPlotter, 1440, 1080)} alt="Schneideplotter schneidet rote Flexfolie">
        <p>
          Mit <strong>Flock- und Flexfolien</strong> verleihen wir Textilien eine besondere Haptik und Tiefe. Während <strong>Flexfolie</strong> für glatte, brillante Oberflächen sorgt, bietet <strong>Flockfolie</strong> eine samtig weiche Struktur mit edlem Look.
        </p>
        <p>
          Beide Varianten sind <strong>langlebig, farbintensiv und waschbeständig</strong>, perfekt geeignet für Arbeitskleidung, Sportbekleidung, Fashion oder Promotionartikel.
        </p>
        <p>
          Durch präzise <strong>CNC-Plottertechnik</strong> schneiden wir jedes Motiv millimetergenau, in kräftigen Farben oder Metallic-Optik – ganz nach Ihrem Corporate Design.
        </p>
        <p>
          Kombiniert mit Wärme-Transfer-Technologie entsteht ein Ergebnis, das optisch überzeugt und sich zugleich hochwertig anfühlt.
        </p>
      </Feature>

      <section className="border-t-2 border-ink py-20 lg:py-28">
        <Container>
          <Slug page="Textildruck" />
          <Register as="h2" className="display mt-10 text-[clamp(2.4rem,6vw,5rem)]">
            Poloshirt, T-shirt, Pullover, Zipper, Käpi, Schurze
          </Register>
          <div className="mx-auto mt-14 max-w-[980px]">
            <ProductWheel />
          </div>
          <div className="mt-14 flex justify-center">
            <Anfragen />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
