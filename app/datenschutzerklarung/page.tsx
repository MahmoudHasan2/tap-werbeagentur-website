import type { Metadata } from "next";
import { CONTACT } from "@/lib/content";
import { Container, PageHead } from "@/components/sections";

export const metadata: Metadata = { title: "Datenschutzerklärung" };

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Allgemeine Hinweise",
    body: (
      <p>
        Der Schutz Ihrer persönlichen Daten ist uns sehr wichtig. Wir behandeln Ihre personenbezogenen Daten vertraulich und gemäß den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung. Diese Erklärung informiert Sie darüber, welche Daten wir erheben, wie wir sie nutzen und welche Rechte Sie haben.
      </p>
    ),
  },
  {
    title: "2. Verantwortliche Stelle",
    body: (
      <>
        <p>
          TAP Werbeagentur
          <br />
          Inhaber: Tarek Hassan
          <br />
          Glockenstraße 5, 30890 Barsinghausen
          <br />
          Deutschland
        </p>
        <p>
          Telefon: +49 (0) 176 621 547 40
          <br />
          E-Mail:{" "}
          <a href={`mailto:${CONTACT.email}`} className="ink-link text-ink">
            {CONTACT.email}
          </a>
        </p>
      </>
    ),
  },
  {
    title: "3. Erhebung und Verarbeitung personenbezogener Daten",
    body: (
      <>
        <p>
          Wir erheben personenbezogene Daten nur, wenn Sie uns diese freiwillig mitteilen, z. B. durch eine Anfrage per Kontaktformular, E-Mail oder Telefon. Diese Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage oder zur Vertragserfüllung genutzt.
        </p>
        <p>Eine Weitergabe an Dritte erfolgt nur, wenn dies zur Erfüllung gesetzlicher Pflichten oder zur Vertragserfüllung erforderlich ist.</p>
      </>
    ),
  },
  {
    title: "4. Server-Log-Dateien",
    body: (
      <>
        <p>Beim Besuch unserer Website speichert der Server automatisch Informationen in sogenannten Log-Dateien:</p>
        <ul>
          <li>Browsertyp und Browserversion</li>
          <li>Betriebssystem</li>
          <li>Referrer URL</li>
          <li>Hostname des zugreifenden Rechners</li>
          <li>Uhrzeit der Serveranfrage</li>
        </ul>
        <p>Diese Daten sind nicht bestimmten Personen zuordenbar und dienen ausschließlich der technischen Sicherheit und Optimierung der Website.</p>
      </>
    ),
  },
  {
    title: "5. Verwendung von Cookies",
    body: (
      <p>
        Unsere Website verwendet teilweise Cookies. Cookies richten auf Ihrem Endgerät keinen Schaden an und enthalten keine Viren. Sie dienen dazu, unsere Website nutzerfreundlicher, effektiver und sicherer zu machen. Sie können die Speicherung von Cookies in Ihrem Browser deaktivieren, was jedoch die Funktionalität der Seite einschränken kann.
      </p>
    ),
  },
  {
    title: "6. Google Services & Analysen",
    body: (
      <p>
        Sofern wir Google-Dienste (z. B. Google Analytics oder Google Fonts) verwenden, geschieht dies zur Optimierung unserer Inhalte und Darstellung. Dabei können anonymisierte Nutzungsdaten an Google übertragen werden. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Sie können der Erfassung Ihrer Daten durch Google jederzeit widersprechen.
      </p>
    ),
  },
  {
    title: "7. Kontaktformular",
    body: (
      <p>
        Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
      </p>
    ),
  },
  {
    title: "8. Rechte der betroffenen Person",
    body: (
      <>
        <p>Sie haben das Recht:</p>
        <ul>
          <li>Auskunft über Ihre gespeicherten Daten zu verlangen,</li>
          <li>Berichtigung oder Löschung Ihrer Daten zu verlangen,</li>
          <li>Einschränkung der Verarbeitung zu beantragen,</li>
          <li>Widerspruch gegen die Verarbeitung einzulegen,</li>
          <li>Datenübertragbarkeit zu verlangen,</li>
          <li>sich bei einer Aufsichtsbehörde zu beschweren.</li>
        </ul>
      </>
    ),
  },
  {
    title: "9. SSL-/TLS-Verschlüsselung",
    body: (
      <p>
        Diese Website nutzt eine SSL-/TLS-Verschlüsselung, um die Übertragung vertraulicher Inhalte zu schützen. Eine verschlüsselte Verbindung erkennen Sie an „https://“ in der Adresszeile Ihres Browsers.
      </p>
    ),
  },
  {
    title: "10. Aktualität und Änderung dieser Datenschutzerklärung",
    body: (
      <p>
        Diese Datenschutzerklärung ist aktuell gültig und entspricht dem Stand vom Oktober 2025. Wir behalten uns das Recht vor, sie bei Bedarf an gesetzliche oder technische Änderungen anzupassen.
      </p>
    ),
  },
];

export default function DatenschutzPage() {
  return (
    <>
      <PageHead page="Datenschutz" title={"Datenschutz­erklärung"} />
      <section className="pb-24">
        <Container className="grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
          <nav aria-label="Abschnitte" className="hidden lg:block">
            <ol className="sticky top-32 space-y-2 border-l-2 border-ink pl-5 text-sm">
              {SECTIONS.map((s, i) => (
                <li key={s.title}>
                  <a href={`#ds-${i + 1}`} className="text-ink-soft transition-colors hover:text-magenta-deep">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mx-7 max-w-3xl sm:mx-9 lg:mx-0">
            {SECTIONS.map((s, i) => (
              <section key={s.title} id={`ds-${i + 1}`} className="scroll-mt-32 border-t border-rule py-8 first:border-t-2 first:border-ink">
                <h2 className="display-wide text-xl sm:text-2xl">{s.title}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-ink-soft [&_li]:relative [&_li]:pl-6 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.6em] [&_li]:before:h-[3px] [&_li]:before:w-3 [&_li]:before:bg-magenta [&_ul]:space-y-1.5">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
