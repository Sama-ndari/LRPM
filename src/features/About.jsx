import { motion } from 'framer-motion';
import { BookOpen, Users, Heart, Globe } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'La Parole',
    description: 'Un enseignement biblique profond et fidèle, ancré dans les Écritures.',
  },
  {
    icon: Users,
    title: 'La Communauté',
    description: 'Une famille spirituelle unie, où chacun trouve sa place et son appel.',
  },
  {
    icon: Heart,
    title: 'La Prière',
    description: 'Un lieu d\'intercession puissante où les montagnes sont déplacées par la foi.',
  },
  {
    icon: Globe,
    title: 'La Mission',
    description: 'Porter l\'Évangile au-delà des frontières, transformant des vies partout.',
  },
];

/**
 * About section showcasing the four pillars of the ministry.
 */
export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-mist py-24 sm:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Qui sommes-nous"
          title="Une Montagne de Prière"
          description="Lahay Roy Prayer Mountain est un lieu consacré à la rencontre avec Dieu. Depuis notre fondation, nous croyons que la prière transforme les coeurs, les familles et les nations."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeInUp}
              className="group rounded-2xl border border-mist-dark/40 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:border-gold/30"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-mountain-dark">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-serif text-xl font-semibold text-mountain">{title}</h3>
              <p className="text-sm leading-relaxed text-mountain-light/70">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
