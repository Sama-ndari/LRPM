/* Sentences the scripts write, and dates as each language writes them. */

const WORDS = {
  fr: {
    newTab: "(s'ouvre dans un nouvel onglet)",
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    nowTitle: '{title}, en ce moment',
    nextTitle: 'Prochain rendez-vous : {title}',
    dayAtTime: '{day} à {time}',
    oneLamp: 'Votre lampe brille sur le chemin.',
    manyLamps: 'Vos {count} lampes brillent sur le chemin.',
    night: 'La montagne de prière, la nuit : un chemin éclairé monte vers une chapelle allumée.',
    dawn: "La montagne de prière à l'aube : un chemin monte vers une chapelle.",
    day: 'La montagne de prière en plein jour : un chemin monte vers une chapelle.',
    dusk: 'La montagne de prière au crépuscule : un chemin monte vers une chapelle.',
    upcoming: 'À venir ({count})',
    past: 'Passés ({count})',
    allCategories: 'Tous',
    weekly: 'Chaque semaine',
    now: 'En ce moment',
    hours: 'de {start} à {end}',
    range: 'du {from} au {to}',
    addToCalendar: 'Ajouter à mon calendrier',
    addLabel: 'Ajouter {title} à mon calendrier',
    minutes: '{count} min',
    watch: 'Regarder',
    find: 'Trouver sur YouTube',
    visitSubject: 'Je viens vous rendre visite',
    visitBody:
      'Bonjour,\n\nJe souhaite venir à : {title}, {day} à {time}.\nNous serons : \n\nMon nom : \nMon téléphone : ',
    giveSubject: 'Je souhaite faire un don',
    members: 'Rejoignez notre communauté de plus de {count} fidèles.',
    rights: '© {year} {name}. Tous droits réservés.',
    nameMissing: 'Écrivez votre nom, ou choisissez de rester anonyme.',
    emailMissing: "Écrivez votre email pour qu'on puisse vous répondre.",
    emailWrong: "Cet email n'est pas complet. Exemple : jean@exemple.com",
    messageMissing: 'Écrivez votre requête.',
    messageShort: 'Dites-en un peu plus : 10 caractères au minimum.',
    mailReady:
      "Envoyez-le depuis votre application mail. Si rien ne s'est ouvert, copiez-le et écrivez à {email}.",
    copied: 'Message copié',
    copyFailed: "La copie n'a pas marché. Écrivez à {email}.",
    prayerSubject: 'Requête de prière',
    prayerFrom: 'De la part de {name}',
    prayerAnonymous: 'Requête anonyme',
    prayerEmail: 'Email : {email}',
    prayerReply: 'Je souhaite recevoir une réponse.',
  },
  en: {
    newTab: '(opens in a new tab)',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    nowTitle: '{title}, right now',
    nextTitle: 'Next gathering: {title}',
    dayAtTime: '{day} at {time}',
    oneLamp: 'Your lamp is shining on the path.',
    manyLamps: 'Your {count} lamps are shining on the path.',
    night: 'The prayer mountain at night: a lit path climbs to a glowing chapel.',
    dawn: 'The prayer mountain at dawn: a path climbs to a chapel.',
    day: 'The prayer mountain by day: a path climbs to a chapel.',
    dusk: 'The prayer mountain at dusk: a path climbs to a chapel.',
    upcoming: 'Upcoming ({count})',
    past: 'Past ({count})',
    allCategories: 'All',
    weekly: 'Every week',
    now: 'Right now',
    hours: 'from {start} to {end}',
    range: 'from {from} to {to}',
    addToCalendar: 'Add to my calendar',
    addLabel: 'Add {title} to my calendar',
    minutes: '{count} min',
    watch: 'Watch',
    find: 'Find on YouTube',
    visitSubject: 'I am coming to visit',
    visitBody:
      'Hello,\n\nI would like to come to: {title}, {day} at {time}.\nThere will be this many of us: \n\nMy name: \nMy phone: ',
    giveSubject: 'I would like to give',
    members: 'Join our community of more than {count} members.',
    rights: '© {year} {name}. All rights reserved.',
    nameMissing: 'Write your name, or choose to stay anonymous.',
    emailMissing: 'Write your email so that we can reply.',
    emailWrong: 'This email is not complete. Example: jean@example.com',
    messageMissing: 'Write your request.',
    messageShort: 'Tell us a little more: at least 10 characters.',
    mailReady: 'Send it from your mail app. If nothing opened, copy it and write to {email}.',
    copied: 'Message copied',
    copyFailed: 'Copying did not work. Write to {email}.',
    prayerSubject: 'Prayer request',
    prayerFrom: 'From {name}',
    prayerAnonymous: 'Anonymous request',
    prayerEmail: 'Email: {email}',
    prayerReply: 'I would like a reply.',
  },
};

/** The sentence `key` in `language`, with its {blanks} filled from `values`. */
function sentence(language, key, values = {}) {
  return WORDS[language][key].replace(/\{(\w+)\}/g, (_, blank) => values[blank]);
}

function writeDate(date, language, options) {
  return new Intl.DateTimeFormat(language, { timeZone: 'UTC', ...options }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

/** "dimanche 3 janvier" */
function longDay(date, language) {
  return writeDate(date, language, { weekday: 'long', day: 'numeric', month: 'long' });
}

/** "9 février 2026" */
function fullDate(date, language) {
  return writeDate(date, language, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** "janv." */
function shortMonth(date, language) {
  return writeDate(date, language, { month: 'short' });
}

/** "10h00" in French, "10:00" in English. */
function clockTime(time, language) {
  return language === 'fr' ? time.replace(':', 'h') : time;
}
