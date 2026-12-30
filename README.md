# Lahay Roy Prayer Mountain

Website of the Lahay Roy Prayer Mountain ministry, in French and English. Plain
HTML, CSS and JavaScript: nothing to install, nothing to build. Open
`index.html` in a browser to see it.

## Put it online with GitHub Pages

1. Push the project to GitHub, on the `main` branch.
2. In the repository: **Settings**, **Pages**.
3. **Source**: "Deploy from a branch". **Branch**: `main`, folder `/ (root)`. **Save**.

A minute or two later the site is at `https://sama-ndari.github.io/LRPM/`. Each
push updates it. With a free GitHub account the repository must be public.

If the address changes one day, change it too in the `og:image` line of
`index.html`: it is the picture shown when the link is shared.

## Change something

| To change | Open |
| --- | --- |
| Email, phone, address, social pages, number of members | `js/data.js`, `SITE` |
| Events | `js/data.js`, `EVENTS` |
| Sermons and their videos | `js/data.js`, `SERMONS` |
| Ways to give | `js/data.js`, `GIVING_METHODS` |
| Any other text | `index.html`: French in the page, English beside it in `data-en` |
| Short sentences written by the site (dates, errors, mails) | `js/texts.js` |
| Colours | top of `css/base.css`; the four skies in `css/mountain.css` |

Contacts, dates, sermons and social pages are still placeholders. The promises
of the prayer section, the meaning of the name and the logo are to be approved
by the church before going online.

## What the site does by itself

- The sky follows the hour on the mountain: dawn, day, dusk, night.
- "En direct" shows only while a streamed event takes place.
- Events move to "Passés" once over; weekly ones always show their next date.
- The prayer form opens the visitor's mail app with the message ready. Nothing
  is sent until they send it, and the page says so.
- A small mountain follows the reader: its lamp climbs one stop per section, and
  the chapel lights up at the end of the page.
- Each prayer request lights a lamp that flies up to the mountain. Only the number of lamps is
  kept, on the visitor's device.
- Movements stop on devices that ask for less motion.

## Check it

```bash
node --test tests/site.test.js
```

Dates, calendar files, prayer requests, translations, and the files the page
needs. Node 20 or later, no installation.

Fonts: Young Serif and Figtree (Open Font License, in `fonts/`). Icons: Lucide
(ISC).
