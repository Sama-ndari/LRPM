import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mountain } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { NAV_LINKS, SITE } from '@/lib/constants';
import { cn } from '@/lib/utils';
import LiveIndicator from '@/components/ui/LiveIndicator';
import Button from '@/components/ui/Button';

/**
 * Glassmorphism sticky navbar.
 * Gains a frosted background on scroll.
 */
export default function Navbar() {
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 40;
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = useCallback(() => setMobileOpen((v) => !v), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        isScrolled ? 'glass shadow-lg' : 'bg-transparent',
      )}
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Navigation principale"
      >
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-mountain"
          aria-label={`${SITE.name} — Retour à l'accueil`}
        >
          <Mountain className="h-8 w-8 text-gold" aria-hidden="true" />
          <span className="font-serif text-lg font-bold tracking-tight sm:text-xl">
            {SITE.shortName}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200',
                  'hover:bg-mountain/5 hover:text-gold',
                  isScrolled ? 'text-mountain' : 'text-mountain',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="hidden items-center gap-4 lg:flex">
          <LiveIndicator isLive={true} />
          <Button variant="primary" size="sm" aria-label="Faire un don">
            Donner
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="inline-flex items-center justify-center rounded-lg p-2 text-mountain transition-colors hover:bg-mountain/5 lg:hidden"
          onClick={toggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden glass lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 pb-6 pt-2" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMobile}
                    className="block rounded-lg px-4 py-3 text-base font-medium text-mountain transition-colors hover:bg-mountain/5 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-3 flex items-center gap-3 px-4">
                <LiveIndicator isLive={true} />
                <Button variant="primary" size="sm" className="flex-1">
                  Donner
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
