import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum — fesotech GmbH" },
      { name: "description", content: "Impressum der fesotech GmbH, Ampfing — gemäß § 5 TMG." },
      { name: "robots", content: "noindex" },
      { property: "og:url", content: "/impressum" },
    ],
    links: [{ rel: "canonical", href: "/impressum" }],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Impressum" intro="Pflichtangaben gemäß § 5 TMG." />
      <section className="py-20">
        <div className="container-x max-w-3xl space-y-10 text-stone leading-relaxed">
          <Reveal>
            <h2 className="font-serif text-2xl text-foreground mb-3">Anbieter</h2>
            <p>
              fesotech GmbH<br />
              Neuhaus 4<br />
              84539 Ampfing
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-serif text-2xl text-foreground mb-3">Kontakt</h2>
            <p>
              Telefon: +49 (0) 8636 – 69 78 610<br />
              Mobil: +49 (0) 170 9975343<br />
              E-Mail: p.feldl@fesotech.de
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-serif text-2xl text-foreground mb-3">Vertretung &amp; Registereintrag</h2>
            <p>
              Vertreten durch den Geschäftsführer Peter Feldl.<br />
              Eingetragen beim Amtsgericht Traunstein unter HRB-Nr. 17289.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <h2 className="font-serif text-2xl text-foreground mb-3">Zuständige Aufsichtsbehörde</h2>
            <p>
              Registergericht Traunstein<br />
              Herzog-Otto-Str. 1<br />
              83278 Traunstein<br />
              Telefax: 0861 560
            </p>
          </Reveal>
          <Reveal delay={180}>
            <h2 className="font-serif text-2xl text-foreground mb-3">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: 251168409
            </p>
          </Reveal>
          <Reveal delay={220}>
            <h2 className="font-serif text-2xl text-foreground mb-3">Inhaltlich Verantwortlicher</h2>
            <p>
              Inhaltlich Verantwortlicher gemäß § 5 Abs. 1 Nr. 1 TMG, § 55 Abs. 2 RStV:
              Peter Feldl (Anschrift wie oben).
            </p>
          </Reveal>
          <Reveal delay={260}>
            <h2 className="font-serif text-2xl text-foreground mb-3">EU-Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform für die außergerichtliche
              Online-Streitbeilegung (OS-Plattform) bereit, aufrufbar unter{" "}
              <a href="https://ec.europa.eu/odr" className="link-underline text-foreground" target="_blank" rel="noreferrer">
                ec.europa.eu/odr
              </a>
              . Wir erklären, dass wir zur Teilnahme an einem Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle weder verpflichtet noch bereit sind.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <h2 className="font-serif text-2xl text-foreground mb-3">Urheberrecht</h2>
            <p>
              © Copyright fesotech GmbH. Alle Rechte vorbehalten. Texte, Bilder, Grafiken, Sound,
              Animation und Videos sowie deren Anordnung auf den Internetseiten unterliegen dem
              Schutz des Urheberrechts und anderer Schutzgesetze. Die Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung von urheberrechtlich geschützten Werken zu
              kommerziellen Zwecken ist nur mit vorheriger Zustimmung des Urhebers und/oder
              Nutzungsberechtigten erlaubt.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
