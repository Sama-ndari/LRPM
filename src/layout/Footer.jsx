import { Mountain, Mail, Phone, MapPin, Facebook, Youtube, Instagram, Heart } from 'lucide-react';
import { SITE, NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants';

const ICON_MAP = { Facebook, Youtube, Instagram };

/**
 * Responsive footer with social proof and contact info.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-mountain text-mist/80"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#hero" className="inline-flex items-center gap-2 text-mist" aria-label="Retour à l'accueil">
              <Mountain className="h-8 w-8 text-gold" aria-hidden="true" />
              <span className="font-serif text-xl font-bold">{SITE.shortName}</span>
            </a>
            <p className="mt-4 leading-relaxed text-mist/60">{SITE.tagline}</p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Liens rapides">
            <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-gold">
              Navigation
            </h3>
            <ul className="space-y-3" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-gold">
              Contact
            </h3>
            <ul className="space-y-3" role="list">
              <li className="flex items-start gap-3 text-sm text-mist/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{SITE.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center gap-3 text-sm text-mist/60 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-sm text-mist/60 transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-gold">
              Suivez-nous
            </h3>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = ICON_MAP[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-mountain-light/30 text-mist/60 transition-all duration-300 hover:bg-gold hover:text-mountain-dark"
                    aria-label={`Suivez-nous sur ${social.label}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-mist/40">
              Rejoignez notre communauté de plus de <strong className="text-gold">2 500</strong> fidèles.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-mist/10 pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-mist/40">
            &copy; {year} {SITE.name}. Tous droits réservés.
          </p>
          <p className="flex items-center gap-1 text-xs text-mist/40">
            Fait avec <Heart className="h-3 w-3 text-red-400" aria-hidden="true" /> pour la gloire de Dieu.
          </p>
        </div>
      </div>
    </footer>
  );
}
