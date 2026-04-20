/**
 * Application-wide constants.
 * Single source of truth for navigation, social links, and site metadata.
 */

export const SITE = {
  name: 'Lahay Roy Prayer Mountain',
  shortName: 'LRPM',
  tagline: 'Un lieu de prière, d\'adoration et de transformation spirituelle',
  email: 'contact@lahayroy.org',
  phone: '+1 (555) 123-4567',
  address: '123 Mountain Road, Prayer Valley, PV 00001',
};

export const NAV_LINKS = [
  { label: 'Accueil', href: '#hero' },
  { label: 'À Propos', href: '#about' },
  { label: 'Prière', href: '#prayer' },
  { label: 'Événements', href: '#events' },
  { label: 'Sermons', href: '#sermons' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com/lahayroy', icon: 'Facebook' },
  { label: 'YouTube', href: 'https://youtube.com/@lahayroy', icon: 'Youtube' },
  { label: 'Instagram', href: 'https://instagram.com/lahayroy', icon: 'Instagram' },
];

export const EVENTS = [
  {
    id: 1,
    title: 'Nuit de Prière',
    date: '2026-03-07',
    time: '21h00 - 05h00',
    description: 'Une nuit entière consacrée à la prière d\'intercession et à l\'adoration.',
    category: 'Prière',
  },
  {
    id: 2,
    title: 'Conférence de la Montagne',
    date: '2026-03-21',
    time: '09h00 - 17h00',
    description: 'Trois jours d\'enseignements puissants avec des intervenants internationaux.',
    category: 'Conférence',
  },
  {
    id: 3,
    title: 'Culte du Dimanche',
    date: '2026-02-22',
    time: '10h00 - 12h30',
    description: 'Célébration dominicale avec louange, adoration et la Parole de Dieu.',
    category: 'Culte',
  },
  {
    id: 4,
    title: 'Retraite de Jeûne & Prière',
    date: '2026-04-10',
    time: '06h00 - 18h00',
    description: 'Trois jours de consécration dans la présence de Dieu sur la montagne.',
    category: 'Retraite',
  },
  {
    id: 5,
    title: 'École du Dimanche',
    date: '2026-02-22',
    time: '08h30 - 09h45',
    description: 'Enseignement biblique approfondi pour tous les âges.',
    category: 'Éducation',
  },
  {
    id: 6,
    title: 'Concert de Louange',
    date: '2026-05-15',
    time: '18h00 - 21h00',
    description: 'Une soirée d\'adoration avec des artistes chrétiens invités.',
    category: 'Louange',
  },
];

export const SERMONS = [
  {
    id: 1,
    title: 'La Puissance de la Prière Persévérante',
    speaker: 'Pasteur Jean-Marc',
    date: '2026-02-09',
    duration: '45 min',
    thumbnail: null,
  },
  {
    id: 2,
    title: 'Gravir la Montagne de Dieu',
    speaker: 'Pasteur Marie',
    date: '2026-02-02',
    duration: '38 min',
    thumbnail: null,
  },
  {
    id: 3,
    title: 'La Foi qui Déplace les Montagnes',
    speaker: 'Pasteur Jean-Marc',
    date: '2026-01-26',
    duration: '52 min',
    thumbnail: null,
  },
];
