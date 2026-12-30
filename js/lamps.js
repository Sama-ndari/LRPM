/*
 * Lamps on the mountain, one per prayer request. Only their number is kept, on
 * the visitor's device: never a name, never a word of the request.
 */

const LAMPS_KEY = 'lrpm.lamps';

/* Where a lamp can stand along the path, from the foot to the summit. */
const LAMP_SPOTS = [
  [1013, 706], [1082, 684], [1112, 650], [1056, 616], [992, 599], [932, 575], [947, 536],
  [1003, 512], [1062, 497], [1081, 466], [1040, 438], [992, 416], [987, 386], [1012, 348],
];

/** Reads a value kept on the device; null when storage is off or empty. */
function recall(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    // Private browsing may refuse storage: the site works without memory.
    return null;
  }
}

/** Keeps a value on the device when storage allows it. */
function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The value holds until the page is closed.
  }
}

/** How many lamps were lit from this device. */
function litLamps() {
  const count = Number.parseInt(recall(LAMPS_KEY) ?? '0', 10);
  return count > 0 ? count : 0;
}

/** Draws `count` lamps in every scene that shows them. */
function drawLamps(count) {
  const lamps = LAMP_SPOTS.slice(0, count).map(
    ([x, y], index) => `<g class="lamp" style="--index: ${index}">
      <circle class="lamp-halo" cx="${x}" cy="${y}" r="17" />
      <circle class="lamp-flame" cx="${x}" cy="${y}" r="6.5" />
    </g>`,
  );
  for (const place of document.querySelectorAll('.lamps')) {
    // Lamps already in place keep shining: only a change draws them again.
    if (place.childElementCount !== lamps.length) place.innerHTML = lamps.join('');
  }
}
