import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';

/**
 * Reusable section heading molecule.
 * Provides consistent styling & animation for all page sections.
 */
export default function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="mx-auto mb-16 max-w-2xl text-center"
    >
      {eyebrow && (
        <span className="mb-3 inline-block text-sm font-semibold tracking-widest uppercase text-gold">
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-mist' : 'text-mountain'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? 'text-mist/80' : 'text-mountain-light/70'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
