/* Puts the page together: language, sky, menu, events, sermons, giving. */

const LANGUAGE_KEY = 'lrpm.language';
const MINUTE_IN_MS = 60_000;

const state = {
  language: 'fr',
  now: new Date(),
  period: 'upcoming',
  category: 'all',
  lamps: litLamps(),
};

const byId = (id) => document.getElementById(id);
const say = (key, values) => sentence(state.language, key, values);

function fromTemplate(id) {
  return byId(id).content.firstElementChild.cloneNode(true);
}

/* ── Texts and links ─────────────────────────────────── */

/** Shows the French of the page or its data-en, in texts and in labels. */
function translatePage() {
  const isEnglish = state.language === 'en';
  document.documentElement.lang = state.language;
  for (const element of document.querySelectorAll('[data-en]')) {
    element.dataset.fr ??= element.textContent;
    element.textContent = isEnglish ? element.dataset.en : element.dataset.fr;
  }
  for (const element of document.querySelectorAll('[data-en-label]')) {
    element.dataset.frLabel ??= element.getAttribute('aria-label');
    const { enLabel, frLabel } = element.dataset;
    element.setAttribute('aria-label', isEnglish ? enLabel : frLabel);
  }
  for (const button of document.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === state.language));
  }
}

/** Writes the facts of data.js wherever the page shows them. */
function fillFacts() {
  for (const element of document.querySelectorAll('[data-fact]')) {
    element.textContent = SITE[element.dataset.fact];
  }
  byId('mail-ready').textContent = say('mailReady', { email: SITE.email });
  byId('members').textContent = say('members', {
    count: new Intl.NumberFormat(state.language).format(SITE.members),
  });
  byId('rights').textContent = say('rights', { year: state.now.getFullYear(), name: SITE.name });
}

/** Title, day and hour of an event, in the language of the page. */
function describe({ title, date, start }) {
  const { language } = state;
  return {
    title: title[language],
    day: longDay(date, language),
    time: clockTime(start, language),
  };
}

function fillLinks(next) {
  const links = {
    facebook: SITE.facebook,
    instagram: SITE.instagram,
    youtube: SITE.youtube,
    live: `${SITE.youtube}/live`,
    sermons: `${SITE.youtube}/videos`,
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`,
    phone: `tel:${SITE.phone.replace(/[^+\d]/g, '')}`,
    email: `mailto:${SITE.email}`,
    give: mailLink(say('giveSubject')),
    visit: mailLink(say('visitSubject'), next && say('visitBody', describe(next))),
  };
  for (const link of document.querySelectorAll('[data-link]')) link.href = links[link.dataset.link];
}

/* ── The mountain and what happens on it ─────────────── */

function showSky() {
  const phase = skyPhase(mountainClock(state.now, SITE.utcOffset).hour);
  byId('hero').dataset.phase = phase;
  byId('header').dataset.phase = phase;
  byId('hero-scene').setAttribute('aria-label', say(phase));
}

/** The event on air, or else the next one; nothing when the calendar is empty. */
function showGathering(live, next) {
  const event = live ?? next;
  for (const link of document.querySelectorAll('.live')) link.hidden = !live;
  byId('gathering').hidden = !event;
  if (!event) return;
  const about = describe(event);
  byId('gathering-title').textContent = say(live ? 'nowTitle' : 'nextTitle', about);
  byId('gathering-when').textContent = say('dayAtTime', about);
  byId('gathering-when').hidden = Boolean(live);
}

function showVisit(next) {
  if (!next) {
    byId('visit-when').textContent = '';
    return;
  }
  const about = describe(next);
  byId('visit-when').textContent = `${about.title}, ${say('dayAtTime', about)}`;
}

function showLamps() {
  const { lamps } = state;
  const line = byId('hero-lamps');
  line.hidden = lamps === 0;
  line.textContent = lamps === 1 ? say('oneLamp') : say('manyLamps', { count: lamps });
  drawLamps(lamps);
}

/* ── Events ──────────────────────────────────────────── */

function whenOf(event) {
  const { language } = state;
  const day = event.endDate
    ? say('range', { from: longDay(event.date, language), to: longDay(event.endDate, language) })
    : longDay(event.date, language);
  const hours = say('hours', {
    start: clockTime(event.start, language),
    end: clockTime(event.end, language),
  });
  return `${day.charAt(0).toUpperCase()}${day.slice(1)}, ${hours}`;
}

function tagsOf(event) {
  const isOn = event.startsAt <= state.now && state.now < event.endsAt;
  const tags = [
    { text: CATEGORIES[event.category][state.language] },
    event.weekday !== undefined && { text: say('weekly') },
    isOn && { text: say('now'), isNow: true },
  ].filter(Boolean);
  return tags.map(({ text, isNow }) => {
    const tag = document.createElement('span');
    tag.className = isNow ? 'tag tag-now' : 'tag';
    tag.textContent = text;
    return tag;
  });
}

function eventRow(event) {
  const row = fromTemplate('event-row');
  const isPast = state.period === 'past';
  const title = event.title[state.language];
  const text = event.text[state.language];
  const month = shortMonth(event.date, state.language);
  row.querySelector('.event-day').textContent = Number(event.date.slice(8));
  row.querySelector('.event-month').textContent = isPast
    ? `${month} ${event.date.slice(0, 4)}`
    : month;
  row.querySelector('.event-tags').append(...tagsOf(event));
  row.querySelector('h3').textContent = title;
  row.querySelector('time').textContent = whenOf(event);
  row.querySelector('time').dateTime = event.startsAt.toISOString();
  row.querySelector('.event-text').textContent = text;
  const add = row.querySelector('button');
  if (isPast) {
    add.remove();
    return row;
  }
  add.setAttribute('aria-label', say('addLabel', { title }));
  add.querySelector('span').textContent = say('addToCalendar');
  add.addEventListener('click', () => {
    const texts = { title: `${title}, LRPM Church`, description: text, location: SITE.address };
    downloadCalendarFile(event.id, toCalendarFile(event, texts));
  });
  return row;
}

/** Fills `box` with one button per choice; the reader keeps their place in it. */
function showChoices(box, choices, current, onChoose) {
  const hadFocus = box.contains(document.activeElement);
  const buttons = choices.map(({ id, text }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.textContent = text;
    button.setAttribute('aria-pressed', String(id === current));
    button.addEventListener('click', () => onChoose(id));
    return button;
  });
  box.replaceChildren(...buttons);
  if (hadFocus) box.querySelector('[aria-pressed="true"]').focus();
}

function showEvents(agenda) {
  const choose = (change) => {
    Object.assign(state, change);
    showEvents(agenda);
  };
  const periods = ['upcoming', 'past'].map((id) => ({
    id,
    text: say(id, { count: agenda[id].length }),
  }));
  showChoices(byId('periods'), periods, state.period, (period) =>
    choose({ period, category: 'all' }),
  );

  const events = agenda[state.period];
  const categories = [...new Set(events.map((event) => event.category))];
  byId('categories').hidden = categories.length < 2;
  showChoices(
    byId('categories'),
    [
      { id: 'all', text: say('allCategories') },
      ...categories.map((id) => ({ id, text: CATEGORIES[id][state.language] })),
    ],
    state.category,
    (category) => choose({ category }),
  );

  const shown = events.filter(({ category }) => ['all', category].includes(state.category));
  byId('no-event').hidden = shown.length > 0;
  byId('event-list').hidden = shown.length === 0;
  byId('event-list').replaceChildren(...shown.map(eventRow));
}

/* ── Sermons and giving ──────────────────────────────── */

const COVERS = ['dawn', 'dusk', 'night', 'day'];

function sermonCard(sermon, index) {
  const card = fromTemplate('sermon-card');
  const title = sermon.title[state.language];
  const search = `${SITE.youtube}/search?query=${encodeURIComponent(title)}`;
  card.querySelector('.scene').dataset.phase = COVERS[index % COVERS.length];
  card.querySelector('.tag').textContent = say('minutes', { count: sermon.minutes });
  card.querySelector('.sermon-title').textContent = title;
  card.querySelector('a').href = sermon.videoUrl ?? search;
  card.querySelector('.sermon-speaker').textContent = sermon.speaker;
  card.querySelector('time').textContent = fullDate(sermon.date, state.language);
  card.querySelector('time').dateTime = sermon.date;
  card.querySelector('.sermon-action').textContent = say(sermon.videoUrl ? 'watch' : 'find');
  return card;
}

function showGivingMethods() {
  byId('giving-none').hidden = GIVING_METHODS.length > 0;
  byId('giving-methods').hidden = GIVING_METHODS.length === 0;
  const rows = GIVING_METHODS.map((method) => {
    const row = fromTemplate('giving-method');
    row.querySelector('dt').textContent = method.label;
    row.querySelector('.giving-value').textContent = method.value;
    row.querySelector('.giving-holder').textContent = method.holder ?? '';
    return row;
  });
  byId('giving-methods').replaceChildren(...rows);
}

function setUpGiving() {
  const giving = byId('giving');
  for (const button of document.querySelectorAll('.open-giving')) {
    button.addEventListener('click', () => {
      toggleMenu(false);
      giving.showModal();
    });
  }
  byId('close-giving').addEventListener('click', () => giving.close());
  giving.addEventListener('click', ({ target }) => {
    if (target === giving) giving.close();
  });
}

/* ── Top bar ─────────────────────────────────────────── */

/** Solid, to read over any section, once the page moves or the menu opens. */
function showHeader() {
  const isOpen = !byId('mobile-menu').hidden;
  byId('header').classList.toggle('is-solid', isOpen || window.scrollY > 24);
}

function toggleMenu(isOpen) {
  byId('mobile-menu').hidden = !isOpen;
  byId('menu-button').setAttribute('aria-expanded', String(isOpen));
  byId('menu-button').setAttribute('aria-label', say(isOpen ? 'closeMenu' : 'openMenu'));
  showHeader();
}

function setUpHeader() {
  const menu = byId('mobile-menu');
  byId('menu-button').addEventListener('click', () => toggleMenu(menu.hidden));
  menu.addEventListener('click', ({ target }) => {
    if (target.closest('nav a')) toggleMenu(false);
  });
  window.addEventListener('keydown', ({ key }) => {
    if (key === 'Escape' && !menu.hidden) toggleMenu(false);
  });
  window.addEventListener('scroll', showHeader, { passive: true });
  showHeader();
}

/* ── Start ───────────────────────────────────────────── */

let shownAgenda = '';

/** Shows what depends on the hour. Events are redrawn only when they change. */
function showNow() {
  const agenda = splitAgenda(EVENTS, state.now, SITE.utcOffset);
  const live = liveEvent(EVENTS, state.now, SITE.utcOffset);
  // The service people come to first, rather than whatever starts earliest.
  const next = agenda.upcoming.find((event) => event.isStreamed) ?? agenda.upcoming[0];
  showSky();
  showGathering(live, next);
  showVisit(next);
  fillLinks(next);
  const signature = JSON.stringify([state.language, live?.id, agenda, agenda.upcoming.map(isOnNow)]);
  if (signature === shownAgenda) return;
  shownAgenda = signature;
  showEvents(agenda);
}

function isOnNow(event) {
  return event.startsAt <= state.now;
}

function showAll() {
  translatePage();
  fillFacts();
  showLamps();
  byId('sermon-list').replaceChildren(...SERMONS.map(sermonCard));
  showGivingMethods();
  showNow();
  for (const note of document.querySelectorAll('.new-tab')) note.textContent = say('newTab');
}

function firstLanguage() {
  const saved = recall(LANGUAGE_KEY);
  if (saved in WORDS) return saved;
  return navigator.language?.startsWith('en') ? 'en' : 'fr';
}

function setUpLanguage(setLanguage) {
  for (const button of document.querySelectorAll('[data-language]')) {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.language);
      remember(LANGUAGE_KEY, state.language);
    });
  }
}

function start() {
  state.language = firstLanguage();
  const prayer = setUpPrayer(
    () => state.language,
    () => {
      state.lamps += 1;
      remember(LAMPS_KEY, String(state.lamps));
      showLamps();
    },
  );
  const setLanguage = (language) => {
    state.language = language;
    showAll();
    prayer.translate();
    toggleMenu(!byId('mobile-menu').hidden);
  };
  setUpLanguage(setLanguage);
  setUpHeader();
  setUpGiving();
  setUpMotion();
  setUpClimb();
  setLanguage(state.language);
  setInterval(() => {
    state.now = new Date();
    showNow();
  }, MINUTE_IN_MS);
}

start();
