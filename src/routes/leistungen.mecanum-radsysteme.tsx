import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/site/ServiceDetail";
import heroMecanum from "@/assets/fs/hero-mecanum.jpg";
import mecanum2 from "@/assets/fs/mecanum-2.jpg";
import mecanum3 from "@/assets/fs/mecanum-3.jpg";

export const Route = createFileRoute("/leistungen/mecanum-radsysteme")({
  head: () => ({
    meta: [
      { title: "Mecanum Radsysteme — fesotech GmbH" },
      { name: "description", content: "Omnidirektionale Mobilität dank unserer Mecanum Räder. FTF, Roboter und Fahrzeuge bewegen sich frei in jede Richtung — entwickelt mit der D&T Engineering GmbH." },
      { property: "og:title", content: "Mecanum Radsysteme — fesotech GmbH" },
      { property: "og:description", content: "Omnidirektionale Mobilität dank unserer Mecanum Räder." },
      { property: "og:url", content: "/leistungen/mecanum-radsysteme" },
    ],
    links: [{ rel: "canonical", href: "/leistungen/mecanum-radsysteme" }],
  }),
  component: () => (
    <ServiceDetail
      title="Mecanum Radsysteme"
      subtitle="Omnidirektionale Mobilität"
      heroImage={heroMecanum}
      heroAlt="Mecanum Rad der fesotech GmbH — rote Rollen auf Stahlnabe"
      breadcrumbLabel="Mecanum Radsysteme"
      introHeading="Omnidirektionale Mobilität dank unserer Mecanum Räder"
      introLead="Frei in jede Richtung — ganz ohne Wendekreis."
      introParagraphs={[
        "Unsere Mecanum Radsysteme ermöglichen Ihnen, Ihre FTF, Roboter oder sonstige Fahrzeuge omnidirektional fortzubewegen. Das heißt, Ihr Fahrzeug kann sich auf der Stelle drehen, frei in jedem beliebigen Radius bewegen und in sämtliche Richtungen fahren. Auch spontane Richtungswechsel sind kein Problem — Sie erreichen größtmögliche Flexibilität für Ihre Anwendung.",
        "Wir entwickeln die Mecanum Räder gemeinsam mit der Firma D&T Engineering GmbH. In Verbindung mit stabilen Getrieben und Motoren bekannter deutscher Hersteller sind unsere Räder in verschiedenen Größen, Traglasten und Anbauvarianten verfügbar. Selbstverständlich können Sie auch gerne Ihre eigenen Getriebe bzw. Getriebe-Motor-Kombinationen einsetzen.",
        "Durch unsere individuelle Fertigung können wir flexibel auf Kundenwünsche und spezielle Anforderungen reagieren.",
      ]}
      cardsHeading="Mecanum Räder im Detail"
      cards={[
        { img: heroMecanum, titel: "Omnidirektional", text: "Fahren, drehen und manövrieren in sämtliche Richtungen — ohne Wendekreis." },
        { img: mecanum2, titel: "Robust & individuell", text: "Verschiedene Größen, Traglasten und Anbauvarianten für Ihre Anwendung." },
        { img: mecanum3, titel: "Gemeinsam entwickelt", text: "In Zusammenarbeit mit der D&T Engineering GmbH konstruiert und gefertigt." },
      ]}
      ctaTitle="Mehr Flexibilität für Ihre Fahrzeuge."
      ctaText="Sprechen Sie mit uns über Ihre Anwendung — wir finden die passende Radvariante."
    />
  ),
});
