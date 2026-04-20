import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import { cn } from '@/lib/utils';

/**
 * Reusable Card atom — glass-morphism optional.
 */
export default function Card({ children, glass = false, className, ...props }) {
  return (
    <motion.article
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={cn(
        'rounded-2xl p-6 transition-shadow duration-300',
        glass
          ? 'glass-dark text-mist shadow-lg'
          : 'bg-white shadow-md hover:shadow-xl border border-mist-dark/40',
        className,
      )}
      {...props}
    >
      {children}
    </motion.article>
  );
}
