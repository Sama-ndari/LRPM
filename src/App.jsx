import { lazy, Suspense } from 'react';
import Navbar from '@/layout/Navbar';
import Footer from '@/layout/Footer';
import Hero from '@/features/Hero';

/* Lazy-loaded sections for optimal performance (code splitting) */
const About = lazy(() => import('@/features/About'));
const PrayerRequest = lazy(() => import('@/features/PrayerRequest'));
const Events = lazy(() => import('@/features/Events'));
const Sermons = lazy(() => import('@/features/Sermons'));
const CallToAction = lazy(() => import('@/features/CallToAction'));

/**
 * Minimal fallback while lazy chunks load.
 */
function SectionFallback() {
  return (
    <div className="flex items-center justify-center py-24" aria-busy="true" role="status">
      <span className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-gold border-t-transparent" />
      <span className="sr-only">Chargement...</span>
    </div>
  );
}

/**
 * Root application component.
 * Assembles all sections into a single-page layout.
 */
export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-mountain-dark focus:font-semibold"
      >
        Aller au contenu principal
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <PrayerRequest />
          <Events />
          <Sermons />
          <CallToAction />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
