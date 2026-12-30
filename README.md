# LRPM Church

[![Lahai-Roi Prayer Mountain Church](images/share.webp)](https://samandari.dev/LRPM/)

Website of the **Lahai-Roi Prayer Mountain Church**, in French and English:
who we are, prayer requests, events, sermons, visits and giving.

Plain HTML, CSS and JavaScript. No framework, no dependency, no build: open
`index.html` and it runs.

## The idea

The page is a climb. It opens on the mountain, whose sky follows the real hour
there: dawn, day, dusk or night. While reading, a small mountain stays in the
corner and its lamp goes up one stop per section. At the end, the path is lit up
to the chapel.

Each prayer request lights a lamp, which flies from the button to the mountain
and stays there. Only the number of lamps is kept, on the visitor's own device:
never a name, never a word of the request.

## What it does

- **Events**: weekly ones always show their next date, dated ones move to
  "Passés" once over. Filter by type, add to a calendar (`.ics`).
- **Live**: the "En direct" button shows only while a streamed event takes place,
  on the mountain's clock, wherever the visitor is.
- **Prayer requests**: the form writes the message and opens the visitor's mail
  app. Nothing is sent before they send it, and the page says so.
- **Visit**: next service, address, route, and a message ready to announce a visit.
- **Giving**: the ways to give, or an invitation to write while none is listed.
- **Two languages**: the browser's first, then the one the visitor chose.

## Structure

```
index.html      the page: French text, English beside it in data-en
css/
  base.css      fonts, colours, buttons, tags
  mountain.css  the drawing, its four skies, its movements
  top.css       top bar and first screen
  sections.css  about, events, sermons, visit, footer
  prayer.css    prayer form and giving window
  climb.css     the small mountain and the arrival
  screens.css   wider screens, reduced motion (loaded last)
images/
  logo/         the logo and the seal, for the web and for print
js/
  data.js       contacts, events, sermons, ways to give
  texts.js      sentences written by the scripts, date formats
  agenda.js     next dates, live, hour of the sky, calendar files
  lamps.js      lamps kept on the device
  motion.js     lists that appear, the lamp that flies
  climb.js      the small mountain that follows the page
  prayer.js     the prayer form
  site.js       puts the page together
tests/          node --test, nothing to install
```

The scripts are classic ones, loaded in order, so that the page also runs from
a double-click. They share their top-level names.

## Editing

| To change | Where |
| --- | --- |
| Contacts, social pages, number of members | `SITE` in `js/data.js` |
| Events | `EVENTS` in `js/data.js` |
| Sermons and their videos | `SERMONS` in `js/data.js` |
| Ways to give | `GIVING_METHODS` in `js/data.js` |
| Any text of the page | `index.html`, in both languages |
| Colours | `:root` in `css/base.css`, skies in `css/mountain.css` |

An event has a `date` (and an `endDate` if it lasts several days) or a `weekday`
if it comes back every week:

```js
{
  id: 'youthNight',
  category: 'praise',
  weekday: 5,
  start: '18:00',
  end: '20:00',
  isStreamed: true,
  title: { fr: 'Soirée des jeunes', en: 'Youth night' },
  text: { fr: 'Louange et partage.', en: 'Praise and sharing.' },
}
```

## Logo

In `images/logo/`, all in SVG with the letters turned into shapes, so that no
font is needed; the PNG are 2000 px wide with no background.

| File | Use |
| --- | --- |
| `logo`, `logo-on-dark` | the drawing with the full name and the doves |
| `mark`, `mark-on-dark` | the drawing alone, as on the site |
| `seal` | round, in colour: certificates, posters, profile pictures |
| `seal-one-colour` | round, in one ink: rubber stamps and embossing |

The page draws the mark from `#logo` in `index.html`; its colours are the
`--logo-…` variables of `css/base.css`. `images/icon.svg` is a bolder version
that stays readable at 16 px; `favicon.ico` and `images/icon-180.png` are made
from it.

## Tests

```bash
node --test tests/site.test.js
```

They cover dates, live, calendar files, prayer requests, the climb, both
languages, and every file and drawing the page asks for.

## Accessibility

Keyboard and screen reader friendly, readable at 320 px and with large text,
contrast checked on the four skies. All movement stops when the device asks for
less motion.

## To confirm with the church

Contacts, dates, sermons, speakers and social pages are still sample data. So are
the promises of the prayer section ("confidentialité totale", "jour et nuit").

## Credits

Fonts: Young Serif and Figtree (Open Font License, in `fonts/`). Icons: Lucide
(ISC).
