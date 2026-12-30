/* Run with: node --test tests/site.test.js (nothing to install) */
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const NAMES = `{ SITE, EVENTS, CATEGORIES, SERMONS, WORDS, mountainClock, occurrenceOf, splitAgenda,
  liveEvent, skyPhase, toCalendarFile, findMistakes, prayerText, mailLink,
  climbHeight, climbPhase }`;
const read = (file) => readFileSync(join(__dirname, '..', file), 'utf8');
const code = ['data', 'texts', 'agenda', 'prayer', 'climb'].map((name) => read(`js/${name}.js`)).join('\n');
const site = vm.runInNewContext(`${code}\n;(${NAMES})`, { Intl, URL });

const ZONE = '+02:00';
const at = (text) => new Date(`${text}${ZONE}`);
const eventOf = (id) => site.EVENTS.find((event) => event.id === id);
const ids = (events) => Array.from(events, ({ id }) => id).join(' ');
const request = {
  name: 'Aline',
  email: 'aline@example.test',
  message: 'Priez pour ma famille.',
  isAnonymous: false,
  wantsReply: false,
};
const mistakesOf = (changes) => ({ ...site.findMistakes({ ...request, ...changes }) });

test('the clock is the one of the mountain', () => {
  const clock = site.mountainClock(new Date('2026-12-31T22:30:00Z'), ZONE);
  assert.deepEqual({ ...clock }, { date: '2027-01-01', weekday: 5, hour: 0 });
});

test('a weekly event gives its next date', () => {
  const dateAt = (now) => site.occurrenceOf(eventOf('sundayService'), at(now), ZONE).date;
  assert.equal(dateAt('2026-12-30T12:00:00'), '2027-01-03');
  assert.equal(dateAt('2027-01-03T12:29:00'), '2027-01-03');
  assert.equal(dateAt('2027-01-03T12:30:00'), '2027-01-10');
});

test('an event that ends after midnight ends the next day', () => {
  const event = site.occurrenceOf(eventOf('nightPrayer'), at('2026-03-01T00:00:00'), ZONE);
  assert.equal(event.endsAt.toISOString(), '2026-03-08T03:00:00.000Z');
});

test('each event is either to come or over', () => {
  const { upcoming, past } = site.splitAgenda(site.EVENTS, at('2026-03-22T20:00:00'), ZONE);
  assert.equal(ids(upcoming), 'conference sundaySchool sundayService fasting concert');
  assert.equal(ids(past), 'nightPrayer');
});

test('"live" is on only during the streamed service', () => {
  const liveAt = (now) => site.liveEvent(site.EVENTS, at(now), ZONE)?.id;
  assert.equal(liveAt('2027-01-03T09:00:00'), undefined);
  assert.equal(liveAt('2027-01-03T10:00:00'), 'sundayService');
  assert.equal(liveAt('2027-01-03T12:30:00'), undefined);
});

test('the sky follows the hour', () => {
  assert.deepEqual([0, 5, 7, 17, 19].map(site.skyPhase), ['night', 'dawn', 'day', 'dusk', 'night']);
});

test('the lamp reaches each stop with its section, and the top at the end', () => {
  const marks = [0, 500, 500, 2000, 4000];
  const heights = [-10, 0, 250, 500, 1250, 3000, 9000].map((y) => site.climbHeight(y, marks));
  assert.deepEqual(heights, [0, 0, 0.125, 0.5, 0.625, 0.875, 1]);
  assert.deepEqual([0, 0.5, 0.7, 1].map(site.climbPhase), ['dawn', 'day', 'dusk', 'night']);
});

test('a calendar file has the right hours and escaped texts', () => {
  const texts = { title: 'Culte, louange', description: 'A; B', location: 'Ici' };
  const fileOf = (id) =>
    site.toCalendarFile(site.occurrenceOf(eventOf(id), at('2026-03-01T02:00:00'), ZONE), texts);
  assert.match(fileOf('sundayService'), /DTSTART:20260301T080000Z\r\nDTEND:20260301T103000Z\r\n/);
  assert.match(fileOf('sundayService'), /RRULE:FREQ=WEEKLY\r\nSUMMARY:Culte\\, louange\r\n/);
  assert.doesNotMatch(fileOf('nightPrayer'), /RRULE/);
});

test('each missing field of a prayer request is named', () => {
  assert.deepEqual(mistakesOf({}), {});
  assert.deepEqual(mistakesOf({ name: '', email: '', message: '' }), {
    message: 'messageMissing',
    name: 'nameMissing',
    email: 'emailMissing',
  });
  assert.deepEqual(mistakesOf({ email: 'aline@' }), { email: 'emailWrong' });
  assert.deepEqual(mistakesOf({ message: 'Priez' }), { message: 'messageShort' });
});

test('an anonymous request needs an email only to be answered', () => {
  const anonymous = { name: '', email: '', isAnonymous: true };
  assert.deepEqual(mistakesOf(anonymous), {});
  assert.deepEqual(mistakesOf({ ...anonymous, wantsReply: true }), { email: 'emailMissing' });
});

test('an anonymous request never carries a name or email typed before', () => {
  const text = site.prayerText({ ...request, isAnonymous: true }, 'fr');
  assert.equal(text, 'Priez pour ma famille.\n\nRequête anonyme');
});

test('the mail link keeps accents and line breaks', () => {
  const { searchParams } = new URL(site.mailLink('Requête', 'Un\nDeux & trois'));
  assert.equal(searchParams.get('subject'), 'Requête');
  assert.equal(searchParams.get('body'), 'Un\r\nDeux & trois');
});

test('everything is written in both languages', () => {
  assert.deepEqual(Object.keys(site.WORDS.fr), Object.keys(site.WORDS.en));
  for (const { id, title, text, category } of site.EVENTS) {
    assert.ok(title.fr && title.en && text.fr && text.en && site.CATEGORIES[category], id);
  }
  for (const { title } of site.SERMONS) assert.ok(title.fr && title.en);
});

test('every file and drawing the page asks for exists', () => {
  const page = read('index.html');
  const [, ...files] = ['', ...page.matchAll(/(?:href|src)="(favicon\.ico|(?:css|js|fonts|images)\/[^"]+)"/g)];
  assert.ok(files.length > 10);
  for (const [, file] of files) assert.ok(readFileSync(join(__dirname, '..', file)).length, file);
  for (const [, id] of page.matchAll(/<use href="#([^"]+)"/g)) {
    assert.ok(page.includes(`id="${id}"`), id);
  }
  for (const source of ['site', 'prayer', 'climb']) {
    const found = read(`js/${source}.js`).matchAll(/(?:byId|getElementById|fromTemplate)\('([^']+)'\)/g);
    for (const [, id] of found) assert.ok(page.includes(`id="${id}"`), id);
  }
});
