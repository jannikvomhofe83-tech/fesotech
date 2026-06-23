import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, User, MapPin } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import peterFeldl from "@/assets/fs/peter-feldl.jpg";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt — fesotech GmbH" },
      { name: "description", content: "Kontaktieren Sie die fesotech GmbH in Ampfing. Geschäftsführer Peter Feldl — Telefon +49 (0) 170 9975343 oder E-Mail p.feldl@fesotech.de. Wir freuen uns auf Ihre Anfrage." },
      { property: "og:title", content: "Kontakt — fesotech GmbH" },
      { property: "og:description", content: "Wir freuen uns auf Ihre Anfrage." },
      { property: "og:url", content: "/kontakt" },
    ],
    links: [{ rel: "canonical", href: "/kontakt" }],
  }),
  component: Kontakt,
});

function Kontakt() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Wir freuen uns auf Ihre Anfrage."
        intro="Ob konkrete Anfrage oder erste Idee — rufen Sie uns an oder schreiben Sie uns eine E-Mail. Wir melden uns persönlich bei Ihnen zurück."
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-7">
            <Reveal>
              <span className="eyebrow eyebrow-line">So erreichen Sie uns</span>
            </Reveal>
            <ul className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-12">
              <InfoItem icon={User} label="Ansprechpartner">
                Peter Feldl<br />
                <span className="text-stone">Geschäftsführer</span>
              </InfoItem>
              <InfoItem icon={Phone} label="Telefon">
                <a href="tel:+4986366978610" className="link-underline">+49 (0) 8636 – 69 78 610</a>
                <br />
                <a href="tel:+491709975343" className="link-underline">+49 (0) 170 99 75 343</a>
                <span className="text-stone"> (mobil)</span>
              </InfoItem>
              <InfoItem icon={Mail} label="E-Mail">
                <a href="mailto:p.feldl@fesotech.de" className="link-underline">
                  p.feldl@fesotech.de
                </a>
              </InfoItem>
              <InfoItem icon={MapPin} label="Standort">
                fesotech GmbH<br />
                Neuhaus 4<br />
                84539 Ampfing
              </InfoItem>
            </ul>
          </div>

          <Reveal delay={120} className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden shadow-editorial bg-secondary">
              <img
                src={peterFeldl}
                alt="Peter Feldl, Geschäftsführer der fesotech GmbH"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="font-serif font-semibold text-xl text-white">Peter Feldl</p>
                <p className="text-sm text-white/80">Geschäftsführer</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="relative aspect-[16/9] md:aspect-[21/8] overflow-hidden border border-border">
              <iframe
                title="Standort fesotech GmbH in Ampfing"
                src="https://www.google.com/maps?q=fesotech%20GmbH%2C%20Neuhaus%204%2C%2084539%20Ampfing&output=embed"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-xs text-stone">Neuhaus 4 · 84539 Ampfing</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoItem({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-5">
      <span className="grid place-items-center w-11 h-11 bg-primary-tint text-primary shrink-0">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-stone">{label}</p>
        <div className="mt-2 text-foreground leading-relaxed">{children}</div>
      </div>
    </li>
  );
}
