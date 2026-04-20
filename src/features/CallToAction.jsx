import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { fadeInUp, staggerContainer } from '@/lib/animations';

/**
 * Final call-to-action section before the footer.
 */
export default function CallToAction() {
  return (
    <section
      className="relative overflow-hidden bg-mountain py-24 sm:py-32"
      aria-label="Appel à l'action"
    >
      {/* Gold gradient accent */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.12) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative mx-auto max-w-3xl px-4 text-center sm:px-6"
      >
        <motion.span
          variants={fadeInUp}
          className="mb-4 inline-block text-sm font-semibold tracking-widest uppercase text-gold"
        >
          Rejoignez-nous
        </motion.span>
        <motion.h2
          variants={fadeInUp}
          className="font-serif text-3xl font-bold text-mist sm:text-4xl lg:text-5xl"
        >
          Montez sur la <span className="text-gold">Montagne</span> avec nous
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mist/70"
        >
          Que vous cherchiez la paix, la guérison ou un renouveau spirituel, les portes de Lahay Roy sont ouvertes pour vous.
        </motion.p>
        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button variant="primary" size="lg">
            Planifier ma Visite
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
          <Button variant="outline" size="lg">
            Nous Contacter
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
