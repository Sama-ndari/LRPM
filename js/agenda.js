/* When events take place, on the mountain's own clock, and their calendar files. */

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

function offsetInMs(utcOffset) {
  const [, sign, hours, minutes] = /^([+-])(\d{2}):(\d{2})$/.exec(utcOffset);
  return (sign === '-' ? -1 : 1) * (Number(hours) * 60 + Number(minutes)) * MINUTE;
}

/** Calendar day and hour on the mountain at `now`, whatever the visitor's zone. */
function mountainClock(now, utcOffset) {
  const local = new Date(now.getTime() + offsetInMs(utcOffset));
  return {
    date: local.toISOString().slice(0, 10),
    weekday: local.getUTCDay(),
    hour: local.getUTCHours(),
  };
}

function addDays(date, days) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
}

function occurrence(event, firstDay, lastDay, utcOffset) {
  const isOvernight = event.end <= event.start;
  const endDay = isOvernight ? addDays(lastDay, 1) : lastDay;
  return {
    ...event,
    date: firstDay,
    endDate: lastDay === firstDay ? undefined : lastDay,
    startsAt: new Date(`${firstDay}T${event.start}:00${utcOffset}`),
    endsAt: new Date(`${endDay}T${event.end}:00${utcOffset}`),
  };
}

/** The date of `event` that matters at `now`: the next one if it is weekly. */
function occurrenceOf(event, now, utcOffset) {
  if (event.weekday === undefined) {
    return occurrence(event, event.date, event.endDate ?? event.date, utcOffset);
  }
  const today = mountainClock(now, utcOffset);
  const day = addDays(today.date, (event.weekday - today.weekday + 7) % 7);
  const next = occurrence(event, day, day, utcOffset);
  if (next.endsAt > now) return next;
  const following = addDays(day, 7);
  return occurrence(event, following, following, utcOffset);
}

/**
 * Splits events into those to come, soonest first, and those already over,
 * latest first.
 */
function splitAgenda(events, now, utcOffset) {
  const all = events.map((event) => occurrenceOf(event, now, utcOffset));
  return {
    upcoming: all
      .filter((event) => event.endsAt > now)
      .sort((a, b) => a.startsAt - b.startsAt),
    past: all.filter((event) => event.endsAt <= now).sort((a, b) => b.startsAt - a.startsAt),
  };
}

/** The streamed event taking place at `now`, if there is one. */
function liveEvent(events, now, utcOffset) {
  return events
    .filter((event) => event.isStreamed)
    .map((event) => occurrenceOf(event, now, utcOffset))
    .find((event) => event.startsAt <= now && now < event.endsAt);
}

/** Part of the day the sky shows: 'night', 'dawn', 'day' or 'dusk'. */
function skyPhase(hour) {
  if (hour < 5 || hour >= 19) return 'night';
  if (hour < 7) return 'dawn';
  return hour < 17 ? 'day' : 'dusk';
}

function stamp(date) {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, '');
}

function escapeText(text) {
  return text.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');
}

/** The calendar file (iCalendar) of an event that `occurrenceOf` returned. */
function toCalendarFile(event, { title, description, location }) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LRPM Church//Agenda//FR',
    'BEGIN:VEVENT',
    `UID:${event.id}-${stamp(event.startsAt)}@lahayroy.org`,
    `DTSTAMP:${stamp(event.startsAt)}`,
    `DTSTART:${stamp(event.startsAt)}`,
    `DTEND:${stamp(event.endsAt)}`,
    ...(event.weekday === undefined ? [] : ['RRULE:FREQ=WEEKLY']),
    `SUMMARY:${escapeText(title)}`,
    `DESCRIPTION:${escapeText(description)}`,
    `LOCATION:${escapeText(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

/** Hands `content` to the visitor as a calendar file. */
function downloadCalendarFile(name, content) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${name}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
