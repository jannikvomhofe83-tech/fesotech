import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export interface ServiceCard {
  img: string;
  titel: string;
  text: string;
}

interface ServiceDetailProps {
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  breadcrumbLabel: string;
  introHeading: string;
  introLead?: string;
  introParagraphs: string[];
  cardsHeading?: string;
  cards?: ServiceCard[];
  galleryHeading?: string;
  gallery?: { img: string; alt: string }[];
  ctaTitle: string;
  ctaText: string;
}

export function ServiceDetail({
  title,
  subtitle,
  heroImage,
  heroAlt,
  breadcrumbLabel,
  introHeading,
  introLead,
  introParagraphs,
  cardsHeading,
  cards,
  galleryHeading,
  gallery,
  ctaTitle,
  ctaText,
}: ServiceDetailProps) {
  return (
    <>
      {/* HERO */}
      <section className="relative w-full h-[82svh] min-h-[520px] overflow-hidden">
        <img
          src={heroImage}
          alt={heroAlt}
          width={2688}
          height={1520}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />
        <div className="relative h-full container-x flex flex-col justify-end pb-16 md:pb-24 pt-40 text-white">
          <Reveal>
            <h1 className="font-serif font-semibold text-[clamp(2.4rem,6.5vw,5.5rem)] leading-[0.98] tracking-tight">
              {title}
            </h1>
            <p className="mt-3 font-serif text-2xl md:text-4xl font-light text-white/90">
              {subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="border-b border-border">
        <div className="container-x py-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span aria-hidden>›</span>
          <Link to="/leistungen/mecanum-radsysteme" className="hover:text-foreground transition-colors">Leistungen</Link>
          <span aria-hidden>›</span>
          <span className="text-foreground">{breadcrumbLabel}</span>
        </div>
      </div>

      {/* INTRO (dunkel) */}
      <section className="bg-foreground text-background py-20 md:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <h2 className="font-serif font-semibold text-4xl md:text-6xl leading-[1.05]">
                {introHeading}
              </h2>
            </Reveal>
            {introLead && (
              <Reveal delay={100}>
                <p className="mt-8 font-medium text-lg md:text-xl">{introLead}</p>
              </Reveal>
            )}
            <Reveal delay={160}>
              <div className="mt-6 space-y-5 text-background/80 leading-relaxed text-lg text-left md:text-center">
                {introParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-10">
                <Link
                  to="/kontakt"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] hover:bg-primary-dark transition-colors"
                >
                  Jetzt anfragen <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>

          {cards && cards.length > 0 && (
            <>
              {cardsHeading && (
                <Reveal delay={120}>
                  <h3 className="mt-20 md:mt-28 text-center font-serif font-semibold text-3xl md:text-4xl">
                    {cardsHeading}
                  </h3>
                </Reveal>
              )}
              <div className="mt-12 grid md:grid-cols-3 gap-6 md:gap-8">
                {cards.map((c, i) => (
                  <Reveal as="article" key={c.titel} delay={i * 120} className="group">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={c.img}
                        alt={c.titel}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                      <h4 className="absolute bottom-0 left-0 p-6 font-serif font-semibold text-2xl text-white">
                        {c.titel}
                      </h4>
                    </div>
                    <p className="mt-4 text-background/75 leading-relaxed">{c.text}</p>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* GALLERY */}
      {gallery && gallery.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="container-x">
            {galleryHeading && (
              <Reveal>
                <h2 className="text-center font-serif font-semibold text-3xl md:text-5xl leading-[1.05]">
                  {galleryHeading}
                </h2>
              </Reveal>
            )}
            <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
              {gallery.map((g, i) => (
                <Reveal key={g.img} delay={(i % 3) * 80} className="group">
                  <div className="relative aspect-square overflow-hidden bg-secondary shadow-editorial">
                    <img
                      src={g.img}
                      alt={g.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-x py-20 md:py-24 grid md:grid-cols-12 gap-10 items-center">
          <Reveal className="md:col-span-7">
            <h2 className="font-serif font-semibold text-3xl md:text-5xl leading-[1.05]">
              {ctaTitle}
            </h2>
            <p className="mt-4 text-primary-foreground/85 max-w-xl">{ctaText}</p>
          </Reveal>
          <div className="md:col-span-5 md:text-right">
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-3 bg-background text-foreground px-6 py-4 font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              Projekt anfragen <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
