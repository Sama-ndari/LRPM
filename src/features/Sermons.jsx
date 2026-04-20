import { motion } from 'framer-motion';
import { Play, Clock, User, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { SERMONS } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { staggerContainer, fadeInUp } from '@/lib/animations';

/**
 * Sermons grid section with play buttons.
 */
export default function Sermons() {
  return (
    <section
      id="sermons"
      className="bg-white py-24 sm:py-32"
      aria-labelledby="sermons-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Prédications"
          title="Sermons Récents"
          description="Revisitez les messages puissants de nos cultes et laissez la Parole agir dans votre vie."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERMONS.map((sermon) => (
            <motion.article
              key={sermon.id}
              variants={fadeInUp}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-mist-dark/40 bg-mist shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              {/* Thumbnail placeholder */}
              <div className="relative aspect-video bg-gradient-to-br from-mountain to-mountain-light">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/90 text-mountain-dark shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-6 w-6 ml-0.5" aria-hidden="true" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 rounded-md bg-mountain-dark/80 px-2 py-1 text-xs font-medium text-mist">
                  {sermon.duration}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-mountain line-clamp-2 group-hover:text-gold transition-colors duration-200">
                  {sermon.title}
                </h3>
                <div className="mt-3 flex items-center gap-4 text-xs text-mountain-light/60">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {sermon.speaker}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <time dateTime={sermon.date}>{formatDate(sermon.date)}</time>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Button variant="secondary" size="md">
            Tous les Sermons
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
