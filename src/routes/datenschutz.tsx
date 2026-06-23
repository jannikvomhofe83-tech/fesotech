import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz — fesotech GmbH" },
      { name: "description", content: "Datenschutzerklärung der fesotech GmbH, Ampfing." },
      { name: "robots", content: "noindex" },
      { property: "og:url", content: "/datenschutz" },
    ],
    links: [{ rel: "canonical", href: "/datenschutz" }],
  }),
  component: Datenschutz,
});

function Block({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <h2 className="font-serif text-2xl text-foreground mb-3">{title}</h2>
      <div className="space-y-4">{children}</div>
    </Reveal>
  );
}

function Datenschutz() {
  return (
    <>
      <PageHero
        eyebrow="Rechtliches"
        title="Datenschutz"
        intro="Wir nehmen den Schutz Ihrer persönlichen Daten ernst und behandeln sie vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung."
      />
      <section className="py-20">
        <div className="container-x max-w-3xl space-y-12 text-stone leading-relaxed">
          <Block title="1. Datenschutz auf einen Blick">
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
              personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene
              Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>
            <p>
              Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen (z. B. über
              ein Kontaktformular). Andere Daten werden automatisch beim Besuch der Website durch
              unsere IT-Systeme erfasst (vor allem technische Daten wie Internetbrowser,
              Betriebssystem oder Uhrzeit des Seitenaufrufs). Ein Teil der Daten wird erhoben, um
              eine fehlerfreie Bereitstellung der Website zu gewährleisten; andere Daten können zur
              Analyse Ihres Nutzerverhaltens verwendet werden.
            </p>
            <p>
              Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und
              Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein
              Recht, die Berichtigung, Sperrung oder Löschung dieser Daten zu verlangen sowie ein
              Beschwerderecht bei der zuständigen Aufsichtsbehörde.
            </p>
          </Block>

          <Block title="2. Verantwortliche Stelle" delay={60}>
            <p>
              Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p>
              fesotech GmbH<br />
              Neuhaus 4<br />
              84539 Ampfing<br />
              Telefon: +49 (0) 8636 – 69 78 610<br />
              E-Mail: p.feldl@fesotech.de
            </p>
          </Block>

          <Block title="3. Widerruf Ihrer Einwilligung" delay={80}>
            <p>
              Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung
              möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Dazu
              reicht eine formlose Mitteilung per E-Mail an uns. Die Rechtmäßigkeit der bis zum
              Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
            </p>
          </Block>

          <Block title="4. Widerspruchsrecht (Art. 21 DSGVO)" delay={100}>
            <p>
              Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO
              erfolgt, haben Sie jederzeit das Recht, aus Gründen, die sich aus Ihrer besonderen
              Situation ergeben, gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch
              einzulegen; dies gilt auch für ein darauf gestütztes Profiling.
            </p>
            <p>
              Werden Ihre personenbezogenen Daten verarbeitet, um Direktwerbung zu betreiben, haben
              Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung einzulegen. Nach Ihrem
              Widerspruch werden Ihre Daten anschließend nicht mehr zum Zwecke der Direktwerbung
              verwendet.
            </p>
          </Block>

          <Block title="5. Beschwerderecht & Datenübertragbarkeit" delay={120}>
            <p>
              Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei
              einer Aufsichtsbehörde zu. Zudem haben Sie das Recht, Daten, die wir auf Grundlage
              Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich
              oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu
              lassen.
            </p>
          </Block>

          <Block title="6. SSL- bzw. TLS-Verschlüsselung" delay={140}>
            <p>
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher
              Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen
              Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und
              am Schloss-Symbol in Ihrer Browserzeile.
            </p>
          </Block>

          <Block title="7. Cookies & Server-Log-Dateien" delay={160}>
            <p>
              Die Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem
              Rechner keinen Schaden an und enthalten keine Viren. Die meisten der von uns
              verwendeten Cookies sind „Session-Cookies“ und werden nach Ende Ihres Besuchs
              automatisch gelöscht. Sie können Ihren Browser so einstellen, dass Sie über das Setzen
              von Cookies informiert werden und Cookies nur im Einzelfall erlauben.
            </p>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch Informationen in Server-Log-
              Dateien, die Ihr Browser automatisch übermittelt (Browsertyp und -version, verwendetes
              Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der
              Serveranfrage, IP-Adresse). Die Erfassung erfolgt auf Grundlage von Art. 6 Abs. 1
              lit. f DSGVO.
            </p>
          </Block>

          <Block title="8. Kontaktformular & Anfragen" delay={180}>
            <p>
              Wenn Sie uns per Kontaktformular, E-Mail, Telefon oder Telefax Anfragen zukommen
              lassen, werden Ihre Angaben inklusive der von Ihnen angegebenen Kontaktdaten zwecks
              Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese
              Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
            <p>
              Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)
              bzw. auf Grundlage von Art. 6 Abs. 1 lit. b oder f DSGVO. Die Daten verbleiben bei uns,
              bis Sie uns zur Löschung auffordern, Ihre Einwilligung widerrufen oder der Zweck für die
              Datenspeicherung entfällt. Zwingende gesetzliche Aufbewahrungsfristen bleiben unberührt.
            </p>
          </Block>

          <Block title="9. Plugins und Tools" delay={200}>
            <p>
              <strong className="text-foreground font-medium">Google Web Fonts.</strong> Diese Seite
              nutzt zur einheitlichen Darstellung von Schriftarten so genannte Web Fonts, die von
              Google bereitgestellt werden. Beim Aufruf einer Seite lädt Ihr Browser die benötigten
              Web Fonts, um Texte korrekt anzuzeigen. Hierzu nimmt Ihr Browser Verbindung zu den
              Servern von Google auf. Die Nutzung erfolgt im Interesse einer einheitlichen Darstellung
              (Art. 6 Abs. 1 lit. f DSGVO). Weitere Informationen:{" "}
              <a href="https://developers.google.com/fonts/faq" className="link-underline text-foreground" target="_blank" rel="noreferrer">developers.google.com/fonts/faq</a>.
            </p>
            <p>
              <strong className="text-foreground font-medium">Google Maps.</strong> Diese Seite nutzt
              über eine API den Kartendienst Google Maps (Anbieter: Google Inc., 1600 Amphitheatre
              Parkway, Mountain View, CA 94043, USA). Zur Nutzung der Funktionen ist es notwendig,
              Ihre IP-Adresse zu speichern; diese Informationen werden in der Regel an einen Server
              von Google in den USA übertragen. Die Nutzung erfolgt im Interesse einer ansprechenden
              Darstellung und leichten Auffindbarkeit (Art. 6 Abs. 1 lit. f DSGVO). Datenschutz­
              erklärung von Google:{" "}
              <a href="https://policies.google.com/privacy?hl=de" className="link-underline text-foreground" target="_blank" rel="noreferrer">policies.google.com/privacy</a>.
            </p>
          </Block>
        </div>
      </section>
    </>
  );
}
