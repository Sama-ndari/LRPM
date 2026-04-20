import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { EVENTS } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { staggerContainer, fadeInUp } from '@/lib/animations';

/**
 * Events calendar grid section.
 */
export default function Events() {
  return (
    <section
      id="events"
      className="bg-mist py-24 sm:py-32"
      aria-labelledby="events-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Calendrier"
          title="Événements à Venir"
          description="Rejoignez-nous pour des moments de grâce, de communion et de transformation."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {EVENTS.map((event) => (
            <motion.article
              key={event.id}
              variants={fadeInUp}
              className="group relative flex flex-col rounded-2xl border border-mist-dark/40 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-gold/30"
            >
              <Badge color="gold" className="mb-4 self-start">
                {event.category}
              </Badge>

              <h3 className="font-serif text-xl font-semibold text-mountain group-hover:text-gold transition-colors duration-200">
                {event.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-mountain-light/70">
                {event.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-mist-dark/30 pt-4 text-xs text-mountain-light/60">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <time dateTime={event.date}>{formatDate(event.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {event.time}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="md">
            Voir Tous les Événements
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
