import { cn } from '@/lib/utils';

const COLORS = {
  gold: 'bg-gold/15 text-gold-dark',
  mountain: 'bg-mountain/10 text-mountain',
  live: 'bg-red-500/15 text-red-600',
};

/**
 * Small status badge atom.
 */
export default function Badge({ children, color = 'gold', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        COLORS[color],
        className,
      )}
    >
      {children}
    </span>
  );
}
