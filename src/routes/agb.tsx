import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/agb")({
  head: () => ({
    meta: [
      { title: "AGB — fesotech GmbH" },
      { name: "description", content: "Allgemeine Geschäftsbedingungen der fesotech GmbH, Ampfing." },
      { name: "robots", content: "noindex" },
      { property: "og:url", content: "/agb" },
    ],
    links: [{ rel: "canonical", href: "/agb" }],
  }),
  component: AGB,
});

function Paragraph({ nummer, titel, children, delay = 0 }: { nummer: string; titel: string; children: React.ReactNode; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <h2 className="font-serif text-2xl text-foreground mb-4">
        <span className="text-primary">{nummer}</span> {titel}
      </h2>
      <div className="space-y-4">{children}</div>
    </Reveal>
  );
}

function AGB() {
  return (
    <>
      <PageHero
        eyebrow="Rechtliches"
        title="Allgemeine Geschäftsbedingungen"
        intro="Die Lieferungen, Leistungen und Angebote der fesotech GmbH erfolgen ausschließlich auf Grundlage der nachstehenden Geschäftsbedingungen."
      />
      <section className="py-20">
        <div className="container-x max-w-3xl space-y-12 text-stone leading-relaxed">
          <Paragraph nummer="§ 1" titel="Geltung der Bedingungen">
            <p>
              1. Die Lieferungen, Leistungen und Angebote von fesotech GmbH erfolgen ausschließlich
              auf der Grundlage dieser Geschäftsbedingungen. Diese gelten somit auch für alle
              künftigen Geschäftsbeziehungen, selbst wenn sie nicht nochmals ausdrücklich vereinbart
              werden. Spätestens mit der Entgegennahme der Ware oder Leistung gelten diese Bedingungen
              als angenommen. Einer Gegenbestätigung des Käufers unter Hinweis auf seine Einkaufs-
              oder sonstigen Allgemeinen Geschäftsbedingungen wird hiermit widersprochen.
            </p>
            <p>
              2. Sämtliche Vereinbarungen, die zwischen fesotech und dem Käufer zwecks Ausführung
              dieses Vertrags getroffen werden, sind schriftlich niederzulegen.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 2" titel="Angebot und Vertragsschluss" delay={40}>
            <p>
              1. Die Angebote von fesotech sind freibleibend und unverbindlich. Annahmeerklärungen
              und sämtliche Bestellungen bedürfen zur Rechtswirksamkeit der schriftlichen oder
              fernschriftlichen Bestätigung durch fesotech.
            </p>
            <p>
              2. Zeichnungen, Abbildungen, Maße, Gewichte oder sonstige Leistungsdaten sind nur
              verbindlich, wenn dies ausdrücklich schriftlich vereinbart wird.
            </p>
            <p>
              3. Die Verkaufsangestellten von fesotech sind nicht befugt, mündliche Nebenabreden zu
              treffen oder mündliche Zusicherungen zu geben, die über den Inhalt des schriftlichen
              Vertrags hinausgehen.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 3" titel="Preise" delay={60}>
            <p>
              Maßgebend sind die in der Auftragsbestätigung genannten Preise zuzüglich der jeweils
              geltenden Umsatzsteuer. Zusätzliche Lieferungen und Leistungen werden gesondert
              berechnet.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 4" titel="Liefer- und Leistungszeit" delay={80}>
            <p>
              1. Liefertermine oder -fristen, die verbindlich oder unverbindlich vereinbart werden
              können, bedürfen der Schriftform.
            </p>
            <p>
              2. Liefer- und Leistungsverzögerungen aufgrund höherer Gewalt und aufgrund von
              Ereignissen, die fesotech die Lieferung wesentlich erschweren oder unmöglich machen
              (insbesondere Streik, Aussperrung, behördliche Anordnungen usw., auch wenn sie bei
              Lieferanten oder deren Unterlieferanten eintreten), hat fesotech auch bei verbindlich
              vereinbarten Fristen und Terminen nicht zu vertreten. Sie berechtigen fesotech, die
              Lieferung bzw. Leistung um die Dauer der Behinderung zzgl. einer angemessenen Anlaufzeit
              hinauszuschieben oder ganz bzw. teilweise vom Vertrag zurückzutreten.
            </p>
            <p>
              3. Wenn die Behinderung länger als drei Monate dauert, ist der Käufer nach angemessener
              Nachfristsetzung berechtigt, hinsichtlich des noch nicht erfüllten Teils vom Vertrag
              zurückzutreten. Schadensersatzansprüche sind hieraus ausgeschlossen.
            </p>
            <p>
              4. Ansprüche auf Ersatz eines etwaigen Verzugsschadens stehen dem Käufer nur zu, wenn
              der Verzug auf Vorsatz oder grober Fahrlässigkeit beruht.
            </p>
            <p>
              5. fesotech ist zu Teillieferungen und Teilleistungen jederzeit berechtigt. 6. Die
              Einhaltung der Liefer- und Leistungsverpflichtungen setzt die rechtzeitige und
              ordnungsgemäße Erfüllung der Verpflichtungen des Käufers voraus. 7. Kommt der Käufer in
              Annahmeverzug, ist fesotech berechtigt, Ersatz des entstehenden Schadens zu verlangen.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 5" titel="Gefahrübergang" delay={100}>
            <p>
              Die Gefahr geht auf den Käufer über, sobald die Sendung an die den Transport ausführende
              Person übergeben worden ist oder zwecks Versendung das Lager von fesotech verlassen hat.
              Falls der Versand ohne Verschulden von fesotech unmöglich wird, geht die Gefahr mit der
              Meldung der Versandbereitschaft auf den Käufer über.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 6" titel="Mangelhaftung für Sachmängel" delay={120}>
            <p>
              1. Mängelrügen sind unverzüglich schriftlich geltend zu machen; bei versteckten Mängeln
              unverzüglich nach Feststellung. Soweit nichts anderes vereinbart, verjähren alle
              Mängelansprüche zwölf Monate nach Gefahrübergang, sofern das Gesetz keine längeren
              Fristen zwingend vorschreibt.
            </p>
            <p>
              2. Bei begründeter Mängelrüge ist fesotech zur Nacherfüllung verpflichtet. Schlägt diese
              fehl, ist der Besteller berechtigt, den Kaufpreis zu mindern oder vom Vertrag
              zurückzutreten. 3. Eigenmächtiges Nacharbeiten und unsachgemäße Behandlung haben den
              Verlust aller Mängelansprüche zur Folge. 4. Verschleiß oder Abnutzung durch
              vertragsgemäßen Gebrauch zieht keine Gewährleistungsansprüche nach sich.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 7" titel="Eigentumsvorbehalt" delay={140}>
            <p>
              Die Ware bleibt bis zur Erfüllung sämtlicher Forderungen Eigentum von fesotech
              (Vorbehaltsware). Verarbeitung oder Umbildung erfolgen stets für fesotech als
              Hersteller. Der Käufer ist berechtigt, die Vorbehaltsware im ordnungsgemäßen
              Geschäftsverkehr zu verarbeiten und zu veräußern, solange er nicht in Verzug ist;
              Verpfändungen oder Sicherungsübereignungen sind unzulässig. Die aus dem Weiterverkauf
              entstehenden Forderungen tritt der Käufer bereits jetzt sicherungshalber an fesotech ab.
              Bei vertragswidrigem Verhalten – insbesondere Zahlungsverzug – ist fesotech berechtigt,
              die Vorbehaltsware zurückzunehmen.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 8" titel="Zahlung" delay={160}>
            <p>
              1. Soweit nichts anderes vereinbart, sind die Forderungen von fesotech sofort fällig und
              ohne Abzug zahlbar. 2. Eine Zahlung gilt erst dann als erfolgt, wenn fesotech über den
              Betrag verfügen kann. 3. Gerät der Käufer in Verzug, ist fesotech berechtigt, einen
              pauschalen Schadensersatz in Höhe von mindestens 5 % über dem Basiszinssatz zu verlangen;
              der Nachweis eines höheren Schadens bleibt unberührt.
            </p>
            <p>
              4. Werden fesotech Umstände bekannt, die die Kreditwürdigkeit des Käufers in Frage
              stellen, ist fesotech berechtigt, die gesamte Restschuld fällig zu stellen sowie
              Vorauszahlungen oder Sicherheitsleistungen zu verlangen. 5. Der Käufer ist zur
              Aufrechnung, Zurückbehaltung oder Minderung nur berechtigt, wenn die Gegenansprüche
              rechtskräftig festgestellt oder unstreitig sind.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 9" titel="Konstruktionsänderungen" delay={180}>
            <p>
              fesotech behält sich das Recht vor, jederzeit Konstruktionsänderungen vorzunehmen. Eine
              Verpflichtung, derartige Änderungen auch an bereits ausgelieferten Produkten vorzunehmen,
              besteht nicht.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 10" titel="Haftungsbeschränkung" delay={200}>
            <p>
              1. In allen Fällen, in denen fesotech zum Schadens- oder Aufwendungsersatz verpflichtet
              ist, haftet fesotech nur, soweit fesotech, ihren leitenden Angestellten oder
              Erfüllungsgehilfen Vorsatz, grobe Fahrlässigkeit oder eine Verletzung von Leben, Körper
              oder Gesundheit zur Last fällt. Unberührt bleiben die Haftung nach dem
              Produkthaftungsgesetz, die Haftung für die Erfüllung einer Beschaffenheitsgarantie sowie
              für die schuldhafte Verletzung wesentlicher Vertragspflichten.
            </p>
            <p>
              2. Bei Sonderanfertigungen gelten verschärfte gesetzliche Bestimmungen. Konstruktive
              Veränderungen von Artikeln durch den Besteller oder einen von ihm beauftragten Dritten
              sind nur mit vorherigem schriftlichem Einverständnis der Geschäftsleitung von fesotech
              zulässig. 3. fesotech distanziert sich ausdrücklich von allen Inhalten verlinkter Seiten
              und macht sich deren Inhalte nicht zu eigen.
            </p>
          </Paragraph>

          <Paragraph nummer="§ 11" titel="Anwendbares Recht, Gerichtsstand, Sonstiges" delay={220}>
            <p>
              1. Für diese Geschäftsbedingungen und die gesamten Rechtsbeziehungen zwischen fesotech
              und Käufer gilt das Recht der Bundesrepublik Deutschland ohne das UN-Kaufrecht.
            </p>
            <p>
              2. Soweit der Käufer Kaufmann, juristische Person des öffentlichen Rechts oder
              öffentlich-rechtliches Sondervermögen ist, ist ausschließlicher Gerichtsstand für alle
              Streitigkeiten der Sitz des Verkäufers, 84539 Ampfing.
            </p>
            <p>
              3. Sollte eine Bestimmung dieser Geschäftsbedingungen unwirksam sein oder werden, so wird
              hiervon die Wirksamkeit der übrigen Bestimmungen nicht berührt.
            </p>
          </Paragraph>
        </div>
      </section>
    </>
  );
}
