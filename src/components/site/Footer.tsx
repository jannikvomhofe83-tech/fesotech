import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, User } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#141414] text-white/90 mt-32">
      <div className="container-x py-20 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link to="/" className="font-serif text-3xl font-semibold text-white">
            fesotech <span className="text-primary">GmbH</span>
          </Link>
          <p className="mt-3 text-sm tracking-[0.22em] uppercase text-primary">
            Maschinenbau seit 2007
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
            Entwicklung, Fertigung und Vertrieb von Maschinen, Fertigungsteilen und Anlagen —
            kreativ, innovativ und persönlich. Aus Ampfing in Bayern.
          </p>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-5">Kontakt</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><User size={16} className="mt-0.5 text-primary shrink-0" />
              <span>Peter Feldl<br /><span className="text-white/55">Geschäftsführer</span></span>
            </li>
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 text-primary shrink-0" />
              <span>
                <a href="tel:+4986366978610" className="link-underline">+49 (0) 8636 – 69 78 610</a><br />
                <a href="tel:+491709975343" className="link-underline">+49 (0) 170 99 75 343</a>
              </span>
            </li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 text-primary shrink-0" />
              <a href="mailto:p.feldl@fesotech.de" className="link-underline">p.feldl@fesotech.de</a>
            </li>
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 text-primary shrink-0" />
              <span>Neuhaus 4<br />84539 Ampfing</span>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-5">Navigation</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="link-underline">Startseite</Link></li>
            <li><Link to="/unternehmen" className="link-underline">Über uns</Link></li>
            <li><Link to="/leistungen/mecanum-radsysteme" className="link-underline">Leistungen</Link></li>
            <li><Link to="/kontakt" className="link-underline">Kontakt</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-white/50">
          <p>© {new Date().getFullYear()} fesotech GmbH. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <Link to="/impressum" className="hover:text-white">Impressum</Link>
            <Link to="/datenschutz" className="hover:text-white">Datenschutz</Link>
            <Link to="/agb" className="hover:text-white">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
