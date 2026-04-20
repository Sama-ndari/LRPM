import { useState, useEffect } from 'react';
import { throttle } from '@/lib/utils';

/**
 * Tracks vertical scroll position with throttling for performance.
 * @param {number} throttleMs - Throttle interval in milliseconds
 * @returns {number} Current scroll Y position
 */
export function useScrollPosition(throttleMs = 100) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = throttle(() => {
      setScrollY(window.scrollY);
    }, throttleMs);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [throttleMs]);

  return scrollY;
}
