/*
 * Everything that changes with time: contacts, events, sermons, ways to give.
 * The rest of the texts is in index.html, French first and English in data-en.
 */

const SITE = {
  name: 'Lahai-Roi Prayer Mountain Church',
  email: 'contact@lahayroy.org',
  phone: '+1 (555) 123-4567',
  address: '123 Mountain Road, Prayer Valley, PV 00001',
  members: 2500,
  facebook: 'https://facebook.com/lahayroy',
  instagram: 'https://instagram.com/lahayroy',
  youtube: 'https://www.youtube.com/@lahayroy',
  // Clock of the mountain. Burundi has no summer time.
  utcOffset: '+02:00',
};

const CATEGORIES = {
  prayer: { fr: 'Prière', en: 'Prayer' },
  conference: { fr: 'Conférence', en: 'Conference' },
  service: { fr: 'Culte', en: 'Service' },
  retreat: { fr: 'Retraite', en: 'Retreat' },
  teaching: { fr: 'Éducation', en: 'Teaching' },
  praise: { fr: 'Louange', en: 'Praise' },
};

/*
 * One event has either a `date` (and an `endDate` if it lasts several days) or
 * a `weekday` if it comes back every week (0 is Sunday, 6 is Saturday).
 * `isStreamed: true` shows "En direct" while it takes place.
 */
const EVENTS = [
  {
    id: 'nightPrayer',
    category: 'prayer',
    date: '2026-03-07',
    start: '21:00',
    end: '05:00',
    title: { fr: 'Nuit de prière', en: 'Night of prayer' },
    text: {
      fr: "Une nuit entière consacrée à la prière d'intercession et à l'adoration.",
      en: 'A whole night given to intercession and worship.',
    },
  },
  {
    id: 'conference',
    category: 'conference',
    date: '2026-03-21',
    endDate: '2026-03-23',
    start: '09:00',
    end: '17:00',
    title: { fr: 'Conférence de la Montagne', en: 'Mountain Conference' },
    text: {
      fr: "Trois jours d'enseignements puissants avec des intervenants internationaux.",
      en: 'Three days of powerful teaching with international speakers.',
    },
  },
  {
    id: 'sundayService',
    category: 'service',
    weekday: 0,
    start: '10:00',
    end: '12:30',
    isStreamed: true,
    title: { fr: 'Culte du dimanche', en: 'Sunday service' },
    text: {
      fr: 'Célébration dominicale avec louange, adoration et la Parole de Dieu.',
      en: 'Sunday celebration with praise, worship and the Word of God.',
    },
  },
  {
    id: 'fasting',
    category: 'retreat',
    date: '2026-04-10',
    endDate: '2026-04-12',
    start: '06:00',
    end: '18:00',
    title: { fr: 'Retraite de jeûne et prière', en: 'Fasting and prayer retreat' },
    text: {
      fr: 'Trois jours de consécration dans la présence de Dieu sur la montagne.',
      en: 'Three days set apart in the presence of God on the mountain.',
    },
  },
  {
    id: 'sundaySchool',
    category: 'teaching',
    weekday: 0,
    start: '08:30',
    end: '09:45',
    title: { fr: 'École du dimanche', en: 'Sunday school' },
    text: {
      fr: 'Enseignement biblique approfondi pour tous les âges.',
      en: 'In-depth Bible teaching for all ages.',
    },
  },
  {
    id: 'concert',
    category: 'praise',
    date: '2026-05-15',
    start: '18:00',
    end: '21:00',
    title: { fr: 'Concert de louange', en: 'Praise concert' },
    text: {
      fr: "Une soirée d'adoration avec des artistes chrétiens invités.",
      en: 'An evening of worship with guest Christian artists.',
    },
  },
];

/* Add `videoUrl: 'https://…'` to open a video; without it, YouTube is searched. */
const SERMONS = [
  {
    title: { fr: 'La puissance de la prière persévérante', en: 'The power of persevering prayer' },
    speaker: 'Pasteur Jean-Marc',
    date: '2026-02-09',
    minutes: 45,
  },
  {
    title: { fr: 'Gravir la montagne de Dieu', en: 'Climbing the mountain of God' },
    speaker: 'Pasteur Marie',
    date: '2026-02-02',
    minutes: 38,
  },
  {
    title: { fr: 'La foi qui déplace les montagnes', en: 'The faith that moves mountains' },
    speaker: 'Pasteur Jean-Marc',
    date: '2026-01-26',
    minutes: 52,
  },
];

/*
 * Shown in the "Donner" window, for example:
 * { label: 'Mobile money', value: '00 00 00 00', holder: 'Lahai-Roi' }
 * While the list is empty, people are invited to write or call.
 */
const GIVING_METHODS = [];
