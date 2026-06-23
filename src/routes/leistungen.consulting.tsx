import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/site/ServiceDetail";
import consulting from "@/assets/fs/consulting.jpg";

export const Route = createFileRoute("/leistungen/consulting")({
  head: () => ({
    meta: [
      { title: "Consulting — fesotech GmbH" },
      { name: "description", content: "Wir beraten Sie bei Ihren Projekten in den Bereichen Intralogistik und Automatisierung. Profitieren Sie von unserem Fachwissen, um Ihre Ziele optimal zu realisieren." },
      { property: "og:title", content: "Consulting — fesotech GmbH" },
      { property: "og:description", content: "Beratung für Intralogistik und Automatisierung — von der Planung bis zur Umsetzung." },
      { property: "og:url", content: "/leistungen/consulting" },
    ],
    links: [{ rel: "canonical", href: "/leistungen/consulting" }],
  }),
  component: () => (
    <ServiceDetail
      title="Consulting"
      subtitle="Intralogistik & Automatisierung"
      heroImage={consulting}
      heroAlt="Beratung und Zusammenarbeit bei der fesotech GmbH"
      breadcrumbLabel="Consulting"
      introHeading="Wir beraten Sie bei Ihren Projekten"
      introLead="Erfahrung in Planung, Koordination und Umsetzung."
      introParagraphs={[
        "Wir beraten Sie gerne bei Ihren Projekten in den Bereichen der Intralogistik und Automatisierung. Dank unserer langjährigen Erfahrung bei der Planung, Koordination und Umsetzung von diversen Projekten unterschiedlicher Größenordnungen können wir Ihnen hierbei Unterstützung und Know-how bieten.",
        "Profitieren Sie von unserem Fachwissen, um Ihre Ziele optimal zu realisieren.",
        "Selbstverständlich sind wir auch nach Projektende als Ansprechpartner für Sie verfügbar.",
      ]}
      ctaTitle="Lassen Sie uns über Ihr Projekt sprechen."
      ctaText="Ob Planung, Koordination oder Umsetzung — wir unterstützen Sie mit unserem Know-how."
    />
  ),
});
