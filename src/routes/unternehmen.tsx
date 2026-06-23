import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lightbulb, Cog, Handshake } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import gebaeude from "@/assets/fs/gebaeude.jpg";
import fertDrehteile from "@/assets/fs/fert-drehteile1.jpg";
import ueberZiel from "@/assets/fs/ueber-ziel.jpg";
import heroMecanum from "@/assets/fs/hero-mecanum.jpg";

export const Route = createFileRoute("/unternehmen")({
  head: () => ({
    meta: [
      { title: "Über uns — fesotech GmbH" },
      { name: "description", content: "Seit 2007 entwickeln, fertigen und vertreiben wir Maschinen, Fertigungsteile und Anlagen. Aus der FeSoCut GmbH wurde 2014 die fesotech GmbH in Ampfing, Bayern." },
      { property: "og:title", content: "Über uns — fesotech GmbH" },
      { property: "og:description", content: "Gemeinsam ans Ziel — kreativ, innovativ & persönlich. Seit 2007." },
      { property: "og:url", content: "/unternehmen" },
    ],
    links: [{ rel: "canonical", href: "/unternehmen" }],
  }),
  component: Unternehmen,
});

const meilensteine = [
  {
    jahr: "2007",
    titel: "Die Anfänge als FeSoCut",
    img: fertDrehteile,
    text: [
      "Was zunächst unter dem Namen FeSoCut GmbH und mit der Entwicklung von Trennmaschinen begann, legte den Grundstein für unser heutiges Unternehmen.",
      "Von Anfang an stand der Anspruch im Mittelpunkt, Maschinen, Fertigungsteile und Anlagen in verschiedensten Bereichen zu entwickeln, zu fertigen und zu vertreiben.",
    ],
  },
  {
    jahr: "2014",
    titel: "Aus FeSoCut wird fesotech",
    img: ueberZiel,
    text: [
      "2014 wurde aus der FeSoCut GmbH unsere heutige fesotech GmbH. Mit dem neuen Namen erweiterten wir unser Leistungsspektrum deutlich.",
      "Speziell bei Projekten in den Bereichen der Intralogistik und Automatisierung bieten wir Ihnen seitdem unser Expertenwissen und Know-how.",
    ],
  },
  {
    jahr: "Heute",
    titel: "Innovation aus Ampfing",
    img: heroMecanum,
    text: [
      "An unserem Standort in Ampfing (Bayern) beraten wir Sie bei der Planung und Umsetzung Ihrer Projekte, konstruieren und visualisieren Ihre Ideen oder statten Sie mit unseren eigenen Bauteilen aus — vom Mecanum Rad bis zur vandalensicheren Gehäusetechnik.",
      "Unser Ziel ist es, uns stetig weiterzuentwickeln, um immer neue, innovative und kreative Lösungen für Ihre Bedürfnisse zu kreieren.",
    ],
  },
];

const leitgedanken = [
  { titel: "Kreativ", icon: Lightbulb, text: "Wir konstruieren und visualisieren Ihre Ideen und entwickeln daraus durchdachte, individuelle Lösungen." },
  { titel: "Innovativ", icon: Cog, text: "Wir entwickeln uns stetig weiter, um neue, innovative Lösungen für Ihre Anforderungen zu schaffen." },
  { titel: "Persönlich", icon: Handshake, text: "Wir beraten Sie persönlich — und sind auch nach Projektende verlässlicher Ansprechpartner für Sie." },
];

function Unternehmen() {
  return (
    <>
      {/* HERO */}
      <section className="relative w-full h-[70svh] min-h-[460px] overflow-hidden">
        <img
          src={gebaeude}
          alt="Bürogebäude und Fertigungshallen der fesotech GmbH in Ampfing"
          width={2688}
          height={1520}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />
        <div className="relative h-full container-x flex flex-col justify-end pb-14 md:pb-20 pt-40 text-white">
          <Reveal>
            <span className="eyebrow eyebrow-line" style={{ color: "#F8EAEA" }}>Über uns</span>
            <h1 className="mt-5 font-serif font-semibold text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.98] tracking-tight">
              Gemeinsam ans Ziel
            </h1>
            <p className="mt-3 font-serif text-2xl md:text-3xl font-light text-white/90">
              kreativ, innovativ &amp; persönlich
            </p>
          </Reveal>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="border-b border-border">
        <div className="container-x py-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span aria-hidden>›</span>
          <span className="text-foreground">Über uns</span>
        </div>
      </div>

      {/* INTRO */}
      <section className="pt-20 md:pt-28 pb-4">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="font-serif font-semibold text-4xl md:text-6xl leading-[1.05]">
                Ihr Partner für Maschinen­bau und Automatisierung
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 text-lg text-stone leading-relaxed">
                Seit 2007 entwickeln, fertigen und vertreiben wir Maschinen, Fertigungsteile und Anlagen in verschiedensten Bereichen. Mit uns können Sie Ihre Pläne verwirklichen.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-12 md:py-24">
        <div className="container-x">
          <div className="relative">
            <span
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px border-l border-dashed border-stone/40"
              aria-hidden
            />
            <div className="flex flex-col gap-16 md:gap-28">
              {meilensteine.map((m, i) => {
                const imageLeft = i % 2 === 1;
                return (
                  <Reveal as="div" key={m.titel} className="relative md:grid md:grid-cols-2 md:gap-20 md:items-center">
                    {/* Jahr-Marker auf der Linie */}
                    <span className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center bg-primary text-primary-foreground w-16 h-16 rounded-full font-serif font-semibold text-sm shadow-editorial">
                      {m.jahr}
                    </span>

                    {/* Text */}
                    <div className={imageLeft ? "md:order-2 md:pl-10" : "md:order-1 md:pr-10"}>
                      <span className="md:hidden eyebrow eyebrow-line">{m.jahr}</span>
                      <h3 className="mt-3 md:mt-0 font-serif font-semibold text-3xl md:text-4xl leading-[1.1]">{m.titel}</h3>
                      <div className="mt-5 space-y-4 text-stone leading-relaxed">
                        {m.text.map((p, j) => (
                          <p key={j}>{p}</p>
                        ))}
                      </div>
                    </div>

                    {/* Bild */}
                    <div className={`mt-6 md:mt-0 ${imageLeft ? "md:order-1 md:pr-10" : "md:order-2 md:pl-10"}`}>
                      <div className="relative aspect-[3/2] overflow-hidden shadow-editorial">
                        <img
                          src={m.img}
                          alt={`fesotech GmbH — ${m.titel}`}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* LEITGEDANKEN */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="font-serif font-semibold text-4xl md:text-6xl leading-[1.05]">
                Unsere Leitgedanken
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 text-lg text-stone leading-relaxed">
                Drei Worte bestimmen, wie wir planen, konstruieren und zusammenarbeiten — und prägen jedes Projekt, das wir gemeinsam mit unseren Kunden umsetzen.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-6 md:gap-8">
            {leitgedanken.map((g, i) => (
              <Reveal as="article" key={g.titel} delay={i * 120} className="bg-background border border-border p-8 md:p-10">
                <span className="grid place-items-center w-14 h-14 bg-primary-tint text-primary">
                  <g.icon size={24} />
                </span>
                <h3 className="mt-6 font-serif font-semibold text-2xl md:text-3xl">{g.titel}</h3>
                <p className="mt-4 text-stone leading-relaxed">{g.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-x py-20 md:py-24 grid md:grid-cols-12 gap-10 items-center">
          <h2 className="md:col-span-7 font-serif font-semibold text-3xl md:text-5xl leading-[1.05]">
            Lernen Sie uns kennen.
          </h2>
          <div className="md:col-span-5 md:text-right">
            <Link to="/kontakt" className="inline-flex items-center gap-3 bg-background text-foreground px-6 py-4 font-medium hover:bg-foreground hover:text-background transition-colors">
              Kontakt aufnehmen <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
