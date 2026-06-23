import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/site/ServiceDetail";
import fertDrehteile from "@/assets/fs/fert-drehteile1.jpg";
import fertAchslager from "@/assets/fs/fert-achslager.jpg";
import fertAchslager2 from "@/assets/fs/fert-achslager2.jpg";
import fertSpritzguss from "@/assets/fs/fert-spritzguss1.jpg";
import fertFraes from "@/assets/fs/fert-fraesteil1.jpg";
import fertFraes2 from "@/assets/fs/fert-fraesteile2.jpg";
import fertBlech from "@/assets/fs/fert-blechteil.jpg";
import fertAlufraes from "@/assets/fs/fert-alufraes.jpg";
import fertAutomaten from "@/assets/fs/fert-automatendreh.jpg";
import fertUmlenk from "@/assets/fs/fert-umlenkwelle.jpg";
import fertAlustrang from "@/assets/fs/fert-alustrang.jpg";
import fertPellet from "@/assets/fs/fert-pellet.jpg";
import fertSpritzguss2 from "@/assets/fs/fert-spritzguss2.jpg";
import fertSpritzguss3 from "@/assets/fs/fert-spritzguss3.jpg";
import fertSpritzguss4 from "@/assets/fs/fert-spritzguss4.jpg";
import fertSpritzteile from "@/assets/fs/fert-spritzteile.jpg";
import fertDrehteil2 from "@/assets/fs/fert-drehteil2.jpg";
import fertDrehteil3 from "@/assets/fs/fert-drehteil3.jpg";
import fertDrehteil4 from "@/assets/fs/fert-drehteil4.jpg";
import fertFraesteil3 from "@/assets/fs/fert-fraesteil3.jpg";
import fertBlechwinkel from "@/assets/fs/fert-blechwinkel.jpg";
import fertAluwinkel from "@/assets/fs/fert-aluwinkel.jpg";
import fertAlustrang2 from "@/assets/fs/fert-alustrang2.jpg";
import fertAutomaten2 from "@/assets/fs/fert-automatendreh2.jpg";

export const Route = createFileRoute("/leistungen/fertigungsteile")({
  head: () => ({
    meta: [
      { title: "Fertigungsteile — fesotech GmbH" },
      { name: "description", content: "Spritzguss-, Dreh-, Fräs- und Blechteile. Wir entwerfen, konstruieren und fertigen über unser weltweites Partnernetzwerk und unterstützen Sie bei der Gesamtumsetzung." },
      { property: "og:title", content: "Fertigungsteile — fesotech GmbH" },
      { property: "og:description", content: "Spritzguss-, Dreh-, Fräs- und Blechteile — von der Zeichnung bis zum fertigen Teil." },
      { property: "og:url", content: "/leistungen/fertigungsteile" },
    ],
    links: [{ rel: "canonical", href: "/leistungen/fertigungsteile" }],
  }),
  component: () => (
    <ServiceDetail
      title="Fertigungsteile"
      subtitle="Spritzguss · Dreh · Fräs · Blech"
      heroImage={fertDrehteile}
      heroAlt="Präzisions-Drehteile aus der Fertigung der fesotech GmbH"
      breadcrumbLabel="Fertigungsteile"
      introHeading="Vom Konzept bis zum fertigen Bauteil"
      introLead="Spritzguss-, Dreh-, Fräs- und Blechteile."
      introParagraphs={[
        "Sie haben bereits fertige Zeichnungen und/oder 3D-Modelle und benötigen hierzu die gefertigten Teile? Hier können wir Ihnen durch unser Netzwerk an weltweiten, langjährigen Fertigungspartnern bestimmt weiterhelfen.",
        "Sie haben nur eine Idee oder ein Konzept und benötigen die Umsetzung? Wir entwerfen und konstruieren Ihre Fertigungsteile und beraten Sie gerne bei der Gesamtumsetzung.",
      ]}
      galleryHeading="Aus unserer Fertigung"
      gallery={[
        { img: fertAchslager, alt: "Achslagerungen — Spritzgussteile mit eingespritztem Kugellager" },
        { img: fertDrehteile, alt: "Präzisions-Drehteile" },
        { img: fertFraes, alt: "Frästeil" },
        { img: fertSpritzguss, alt: "Spritzgussteil" },
        { img: fertAlustrang, alt: "Alustrangpressteile" },
        { img: fertAutomaten, alt: "Automatendrehteile" },
        { img: fertBlech, alt: "Blechteil" },
        { img: fertAlufraes, alt: "Aluminium-Frästeile" },
        { img: fertUmlenk, alt: "Umlenkwelle" },
        { img: fertAchslager2, alt: "Achslagerung mit eingespritztem Kugellager" },
        { img: fertFraes2, alt: "Frästeile" },
        { img: fertPellet, alt: "Pelletzuführung" },
        { img: fertSpritzteile, alt: "Spritzteile" },
        { img: fertDrehteil2, alt: "Drehteil" },
        { img: fertBlechwinkel, alt: "Blechwinkel" },
        { img: fertAluwinkel, alt: "Aluwinkel" },
        { img: fertAlustrang2, alt: "Alustrangpressteile" },
        { img: fertAutomaten2, alt: "Automatendrehteile" },
        { img: fertSpritzguss2, alt: "Spritzgussteile" },
        { img: fertDrehteil3, alt: "Drehteil" },
        { img: fertSpritzguss3, alt: "Spritzgussteile" },
        { img: fertDrehteil4, alt: "Drehteil" },
        { img: fertSpritzguss4, alt: "Spritzgussteil" },
        { img: fertFraesteil3, alt: "Frästeil" },
      ]}
      ctaTitle="Zeichnung, Modell oder nur eine Idee?"
      ctaText="Senden Sie uns Ihre Unterlagen — wir kümmern uns um Konstruktion und Fertigung."
    />
  ),
});
