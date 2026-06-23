import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/site/ServiceDetail";
import gehaeuse1 from "@/assets/fs/gehaeuse-1.jpg";
import gehaeuse2 from "@/assets/fs/gehaeuse-2.jpg";
import gehaeuse3 from "@/assets/fs/gehaeuse-3.jpg";

export const Route = createFileRoute("/leistungen/gehaeusetechnik")({
  head: () => ({
    meta: [
      { title: "Gehäusetechnik — fesotech GmbH" },
      { name: "description", content: "Robuste und vandalensichere Gehäuse, optimal für Automaten, Bedienfelder und den Industrieeinsatz. Schutz Ihrer Technik in öffentlich zugänglichen Bereichen." },
      { property: "og:title", content: "Gehäusetechnik — fesotech GmbH" },
      { property: "og:description", content: "Vandalensichere, robuste Gehäuse für öffentliche Bereiche und die Industrie." },
      { property: "og:url", content: "/leistungen/gehaeusetechnik" },
    ],
    links: [{ rel: "canonical", href: "/leistungen/gehaeusetechnik" }],
  }),
  component: () => (
    <ServiceDetail
      title="Gehäusetechnik"
      subtitle="Vandalensicher & robust"
      heroImage={gehaeuse2}
      heroAlt="Vandalensichere Gehäusetechnik der fesotech GmbH"
      breadcrumbLabel="Gehäusetechnik"
      introHeading="Robuste Gehäuse, die Ihrer Technik standhalten"
      introLead="„Unzerstörbare“ Gehäuse für anspruchsvolle Umgebungen."
      introParagraphs={[
        "Vandalensichere Gehäuse, optimal für Automaten (z. B. Bezahl- und Geldautomaten), Bedienfelder und zur Anwendung in der Industrie. Unsere Gehäuse sind bestens geeignet, um Ihre Technik und Anwendungen in öffentlich zugänglichen Bereichen gegen Vandalismus und Beschädigungen zu schützen.",
        "Auch im Industriebereich können „unzerstörbare“ Gehäuse notwendig sein. Sie liefern Ihnen eine sichere Lösung zur Vermeidung von Defekten durch Einflüsse von außen.",
        "Wir bieten Ihnen robuste Gehäuse in unterschiedlichen Materialien. Je nach Anwendung und Einsatzzweck können die unterschiedlichsten Oberflächen und Ausführungen realisiert werden. Selbstverständlich setzen wir auch Ihre Designideen um.",
      ]}
      cardsHeading="Einsatzbereiche"
      cards={[
        { img: gehaeuse3, titel: "Bezahlautomaten", text: "Vandalensichere Gehäuse schützen Bezahl- und Geldautomaten zuverlässig." },
        { img: gehaeuse1, titel: "Bezahlsysteme", text: "Sicherer Schutz für sensible Technik im öffentlich zugänglichen Bereich." },
        { img: gehaeuse2, titel: "Industrie", text: "Robuste Lösungen gegen Defekte durch Einflüsse von außen." },
      ]}
      ctaTitle="Schützen Sie Ihre Technik."
      ctaText="Erzählen Sie uns von Ihrem Einsatzzweck — wir realisieren das passende Gehäuse."
    />
  ),
});
