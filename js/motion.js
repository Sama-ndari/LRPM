/* Lists that appear, and the lamp that flies. Other movements are in css. */

const FLIGHT_IN_MS = 1700;

/** True when the device asks for less motion. */
function prefersStillness() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Hides what is marked `data-reveal` until it comes into view. */
function setUpMotion() {
  if (prefersStillness() || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-seen');
        observer.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  for (const list of document.querySelectorAll('[data-reveal]')) observer.observe(list);
  document.documentElement.classList.add('can-move');
}

/** Middle of a box, measured on the page so that scrolling does not move it. */
function middleOf({ left, top, width, height }) {
  return { x: left + width / 2 + window.scrollX, y: top + height / 2 + window.scrollY };
}

/** Steps of a curve that rises from `from`, then comes down on `to`. */
function flightSteps(from, to) {
  const peak = { x: Math.min(from.x, to.x) - 40, y: Math.min(from.y, to.y) - 160 };
  return Array.from({ length: 25 }, (_, step) => {
    const part = step / 24;
    const left = 1 - part;
    const along = (axis) =>
      left * left * from[axis] + 2 * left * part * peak[axis] + part * part * to[axis];
    return { transform: `translate(${along('x')}px, ${along('y')}px) scale(${1.2 - part * 0.7})` };
  });
}

/**
 * Flies a light from the place `from` to `lamp`, which shines once it lands.
 * Resolves at the landing, at once on devices that ask for less motion.
 */
async function flyLamp(from, lamp) {
  if (!lamp || prefersStillness()) return;
  const light = document.createElement('i');
  light.className = 'flying-lamp';
  document.body.append(light);
  lamp.style.visibility = 'hidden';
  const steps = flightSteps(from, middleOf(lamp.getBoundingClientRect()));
  const flight = light.animate(steps, { duration: FLIGHT_IN_MS, easing: 'ease-in-out' });
  // A hidden tab pauses the flight: the mail must open all the same.
  const landing = new Promise((resolve) => setTimeout(resolve, FLIGHT_IN_MS));
  await Promise.race([flight.finished, landing]);
  light.remove();
  lamp.style.visibility = '';
}
