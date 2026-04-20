import { Radio } from 'lucide-react';

/**
 * Animated live-streaming status indicator.
 */
export default function LiveIndicator({ isLive = false }) {
  if (!isLive) return null;

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full bg-red-500/15 px-3 py-1.5 text-xs font-bold tracking-wide text-red-600 uppercase"
      role="status"
      aria-live="polite"
      aria-label="Diffusion en direct"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600" />
      </span>
      <Radio className="h-3.5 w-3.5" aria-hidden="true" />
      En Direct
    </span>
  );
}
