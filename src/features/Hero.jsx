import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import Button from '@/components/ui/Button';
import { SITE } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/lib/animations';

/**
 * Immersive hero section with parallax background and gradient overlay.
 * Captures the spiritual essence of "La Montagne de Prière".
 */
export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-label="Section d'accueil"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        {/* Gradient overlay simulating a mountain dawn scene */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #0F1B24 0%, #1A2C38 30%, #2A4050 50%, #1A2C38 70%, #0F1B24 100%)',
          }}
        />
        {/* Atmospheric mist layers */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              'radial-gradient(ellipse at 50% 80%, rgba(212,175,55,0.15) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at 30% 20%, rgba(248,250,252,0.05) 0%, transparent 50%)',
          }}
        />
        {/* Mountain silhouette via CSS shapes */}
        <svg
          className="absolute bottom-0 w-full text-mist"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,200 L0,120 Q180,40 360,100 T720,60 T1080,100 T1440,80 L1440,200 Z"
            opacity="0.5"
          />
          <path
            fill="currentColor"
            d="M0,200 L0,150 Q240,80 480,130 T960,90 T1440,120 L1440,200 Z"
          />
        </svg>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Eyebrow */}
          <motion.span
            variants={fadeInUp}
            className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-gold"
          >
            Bienvenue
          </motion.span>

          {/* Heading */}
          <motion.h1
            variants={fadeInUp}
            className="font-serif text-4xl font-bold leading-tight text-mist sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {SITE.name.split(' ').map((word, i) => (
              <span key={i}>
                {word === 'Prayer' || word === 'Mountain' ? (
                  <span className="text-gold">{word}</span>
                ) : (
                  word
                )}{' '}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mist/70 sm:text-xl"
          >
            {SITE.tagline}. Montez plus haut dans sa présence.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Button variant="primary" size="lg" aria-label="Nous rejoindre">
              Nous Rejoindre
            </Button>
            <Button variant="outline" size="lg" aria-label="Regarder le culte en direct">
              <Play className="h-5 w-5" aria-hidden="true" />
              Regarder en Direct
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-mist/50 transition-colors hover:text-gold"
          aria-label="Défiler vers le bas"
        >
          <span className="text-xs tracking-widest uppercase">Découvrir</span>
          <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
