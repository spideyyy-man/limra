/**
 * School facts shown on the site. Every value here is traceable to a public
 * source owned by the school. See CONTENT_VERIFICATION.md before adding to it.
 *
 * Source for address, phone and map link: the bio on instagram.com/limraschool
 * (read 8 Nov 2026).
 */
export const school = {
  name: 'Limra Nursery & Primary School',
  shortName: 'Limra',
  address: {
    street: '1020, TNHB Colony',
    city: 'Madurai',
    pin: '625012',
    state: 'Tamil Nadu',
  },
  phone: { display: '+91 96777 70854', href: 'tel:+919677770854' },
  mapsUrl: 'https://maps.app.goo.gl/1vF3sNs7pgn5spdk7',
  youtubeUrl: 'https://www.youtube.com/@limraschool1866',
  instagramUrl: 'https://www.instagram.com/limraschool/',
  motto: {
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    english: 'Ya Allah, increase me in knowledge',
  },
} as const;

export interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: 'story', label: 'Our story' },
  { id: 'growth', label: 'Growth' },
  { id: 'learning', label: 'Learning' },
  { id: 'school-life', label: 'School life' },
  { id: 'milestones', label: 'Milestones' },
];

export const ADMISSIONS_ID = 'admissions';
