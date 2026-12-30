/*
 * The climb: a small mountain follows the reader. Its lamp goes up the path as
 * the page goes down, one stop per section, while the day passes.
 */

const STOPS = ['about', 'prayer', 'events', 'sermons', 'visit'];
const SVG = 'http://www.w3.org/2000/svg';

/** Where the lamp rests for stop `index`, from 0 (foot) to 1 (chapel). */
const stopHeight = (index) => (index + 1) / (STOPS.length + 1);

/** Hour of the climb: the reader leaves at dawn and arrives at night. */
function climbPhase(height) {
  if (height < 0.2) return 'dawn';
  if (height < 0.6) return 'day';
  return height < 0.8 ? 'dusk' : 'night';
}

/**
 * How high the reader is, from the places `marks` where each stop is reached,
 * the first being the top of the page and the last its end.
 */
function climbHeight(position, marks) {
  const last = marks.length - 1;
  if (position <= marks[0]) return 0;
  if (position >= marks[last]) return 1;
  const next = marks.findIndex((mark) => mark > position);
  const part = (position - marks[next - 1]) / (marks[next] - marks[next - 1]);
  return (next - 1 + part) / last;
}

/** Scroll positions at which the page reaches the top, each stop and the end. */
function readMarks() {
  const middle = window.innerHeight / 2;
  const tops = STOPS.map(
    (id) => document.getElementById(id).getBoundingClientRect().top + window.scrollY - middle,
  );
  const end = document.documentElement.scrollHeight - window.innerHeight;
  return [0, ...tops.map((top) => Math.max(0, top)), end];
}

function drawStops(place, trail) {
  const length = trail.getTotalLength();
  const stops = STOPS.map((_, index) => {
    const { x, y } = trail.getPointAtLength(length * stopHeight(index));
    const stop = document.createElementNS(SVG, 'circle');
    stop.setAttribute('cx', x);
    stop.setAttribute('cy', y);
    stop.setAttribute('r', 15);
    return stop;
  });
  place.replaceChildren(...stops);
  return stops;
}

/** Makes the small mountain follow the page. */
function setUpClimb() {
  const climb = document.getElementById('climb');
  const trail = document.getElementById('trail');
  const walker = document.getElementById('climb-lamp');
  const name = document.getElementById('climb-stop');
  const stops = drawStops(document.getElementById('climb-stops'), trail);
  const length = trail.getTotalLength();
  let isWaiting = false;

  const show = () => {
    isWaiting = false;
    const height = climbHeight(window.scrollY, readMarks());
    const { x, y } = trail.getPointAtLength(length * height);
    walker.setAttribute('transform', `translate(${x} ${y})`);
    climb.dataset.phase = climbPhase(height);
    climb.style.setProperty('--unlit', 1 - height);
    stops.forEach((stop, index) => {
      stop.classList.toggle('is-reached', height >= stopHeight(index) - 0.01);
    });
    const passed = Math.round(height * (STOPS.length + 1)) - 1;
    const reached = STOPS[Math.min(Math.max(passed, 0), STOPS.length - 1)];
    name.textContent = document.querySelector(`.bar-links a[href="#${reached}"]`).textContent;
    const arrival = document.getElementById('arrival').getBoundingClientRect().top;
    const isBetween =
      window.scrollY > window.innerHeight * 0.6 && arrival > window.innerHeight * 0.75;
    climb.classList.toggle('is-shown', isBetween);
    climb.tabIndex = isBetween ? 0 : -1;
  };
  const ask = () => {
    if (isWaiting) return;
    isWaiting = true;
    requestAnimationFrame(show);
  };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  show();
}
