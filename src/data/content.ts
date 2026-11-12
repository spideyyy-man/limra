/**
 * Page copy. Activities named here come from titles and frames published on the
 * school's own channels. Nothing here states a programme, facility, timing or
 * result that the school has not published.
 */

export type EmblemName = 'book' | 'dome' | 'track' | 'spiral' | 'star';

export interface Dimension {
  key: string;
  title: string;
  description: string;
  mediaId: string;
  emblem: EmblemName;
  /** CSS colour tokens for the panel. */
  tint: string;
  ink: string;
}

export const dimensions: Dimension[] = [
  {
    key: 'knowledge',
    title: 'Knowledge',
    description:
      'Lessons carry on in Science Club, Maths Club, English Club and Tamil Mandram, where children test ideas for themselves.',
    mediaId: 'Lns4FBym7yc',
    emblem: 'book',
    tint: 'var(--color-royal)',
    ink: 'var(--color-ivory)',
  },
  {
    key: 'faith',
    title: 'Faith',
    description:
      'The prayer on the school crest asks for more knowledge. Each Ramadan, children recite and explain what they have learned in the school’s own video series.',
    mediaId: 'xIWtwwLbTQw',
    emblem: 'dome',
    tint: 'var(--color-purple-deep)',
    ink: 'var(--color-ivory)',
  },
  {
    key: 'strength',
    title: 'Strength',
    description:
      'Sports Day reached its seventh edition in 2024. Races on the track, skates on the road and games at the park keep children moving.',
    mediaId: 'kFJb-lzdcaE',
    emblem: 'track',
    tint: 'var(--color-sage)',
    ink: 'var(--color-charcoal)',
  },
  {
    key: 'creativity',
    title: 'Creativity',
    description:
      'Saturday craft tables in KG, Rhymes Day, colour days and skits on the Annual Day stage. Children make something, then stand up and show it.',
    mediaId: 'feWuoC1XyMs',
    emblem: 'spiral',
    tint: 'var(--color-gold)',
    ink: 'var(--color-charcoal)',
  },
  {
    key: 'achievement',
    title: 'Achievement',
    description:
      'A Tamil speech at state level, an NSF winner’s stage and the Sports Day prize table. Each one began with a child willing to try.',
    mediaId: 'GmRfpVKjSGk',
    emblem: 'star',
    tint: 'var(--color-charcoal)',
    ink: 'var(--color-ivory)',
  },
];

export interface GalleryFilter {
  key: string;
  label: string;
}

export const galleryFilters: GalleryFilter[] = [
  { key: 'all', label: 'Everything' },
  { key: 'classroom', label: 'Classroom' },
  { key: 'studentActivities', label: 'Clubs and activities' },
  { key: 'creativity', label: 'Creative work' },
  { key: 'sports', label: 'Sports' },
  { key: 'fieldTrips', label: 'Field trips' },
  { key: 'annualDay', label: 'Annual Day' },
];

/** Hand-ordered so the first view of the gallery mixes shapes and subjects. */
export const galleryOrder: string[] = [
  'taa664uMVmU',
  'feWuoC1XyMs',
  '7bc16R8awG4',
  'Lns4FBym7yc',
  'M1zcsgJ8Jc8',
  'NkQReaaAxCI',
  '47mZFOfvUEM',
  '5TUXzHT9qwQ',
  'HDbz1BTR9n4',
  'U3JLyTcvWvo',
  'Qr5ZDrdzNIs',
  'Q37rb89ZDIg',
  'OF9mNMXiWS0',
  'qlHoqxGGYc4',
  'kFJb-lzdcaE',
  '6cVdtoVGeKc',
  'B0lsYblw9zM',
  'xIWtwwLbTQw',
  'aq4Xq9RO8x4',
];

export interface Trait {
  key: string;
  title: string;
  line: string;
  mediaId: string;
}

export const traits: Trait[] = [
  {
    key: 'creativity',
    title: 'Creativity',
    line: 'Paper, colour and glue on a Saturday in KG. A craft table has room for more than one right answer.',
    mediaId: 'feWuoC1XyMs',
  },
  {
    key: 'communication',
    title: 'Communication',
    line: 'From English Club games to a Tamil speech at state level, children learn to find the words and say them out loud.',
    mediaId: 'DGjGlqKYIMY',
  },
  {
    key: 'teamwork',
    title: 'Teamwork',
    line: 'Nobody gets through a Sports Day tunnel alone. The whole line has to move together.',
    mediaId: '47mZFOfvUEM',
  },
  {
    key: 'problem-solving',
    title: 'Problem-solving',
    line: 'Set up the experiment, watch closely, work out what happened. Water electrolysis looks different when you run it yourself.',
    mediaId: '7bc16R8awG4',
  },
  {
    key: 'confidence',
    title: 'Confidence',
    line: 'One child, one microphone, one rhyme. On KG Rhymes Day, standing up in front of people starts early.',
    mediaId: 'NkQReaaAxCI',
  },
  {
    key: 'exploration',
    title: 'Exploration',
    line: 'Field trips take the questions outdoors, and bring new ones back to the classroom.',
    mediaId: 'OF9mNMXiWS0',
  },
];

export interface DayStage {
  key: string;
  title: string;
  line: string;
  mediaId: string;
}

export const dayStages: DayStage[] = [
  {
    key: 'arrive',
    title: 'Arrive',
    line: 'Bags down, lines formed, and everyone starts by saying the same words together.',
    mediaId: 'rmrqDoQuP4Y',
  },
  {
    key: 'learn',
    title: 'Learn',
    line: 'A lesson becomes something to hold up, act out and explain to the class.',
    mediaId: 'U3JLyTcvWvo',
  },
  {
    key: 'create',
    title: 'Create',
    line: 'Letters get written and folded, and models get glued together.',
    mediaId: 'ETESeeaVizA',
  },
  {
    key: 'move',
    title: 'Move',
    line: 'Time outside to run, throw, balance and try that again.',
    mediaId: 'Qr5ZDrdzNIs',
  },
  {
    key: 'together',
    title: 'Together',
    line: 'Group games and trips where children look after each other.',
    mediaId: 'M1zcsgJ8Jc8',
  },
  {
    key: 'celebrate',
    title: 'Celebrate',
    line: 'Voices together for the days the whole school remembers.',
    mediaId: 'xIWtwwLbTQw',
  },
];

export interface Milestone {
  mediaId: string;
  title: string;
  /** Date as printed in the source, or the upload month when the source gives none. */
  when: string;
  kind: string;
}

export interface MilestoneYear {
  year: string;
  items: Milestone[];
}

export const featuredMilestones = [
  { mediaId: 'z36Z2JMDAPM', title: 'NSF Winner', when: '2024' },
  { mediaId: 'DGjGlqKYIMY', title: 'Tamil speech at state level', when: '2024' },
  { mediaId: 'GmRfpVKjSGk', title: '7th Sports Day prize-giving', when: '26 August 2024' },
];

export const milestoneYears: MilestoneYear[] = [
  {
    year: '2025',
    items: [
      { mediaId: 'MdWl_KuWQuU', title: 'Asking parents about Olympic Day', when: 'August', kind: 'Sports' },
      { mediaId: 'XBZXgHI9nBk', title: 'A lesson on the lungs', when: '1 August', kind: 'Learning' },
      { mediaId: 'rmrqDoQuP4Y', title: 'Taking the oath together', when: '3 July', kind: 'Assembly' },
      { mediaId: 'IXwUPTv-dtQ', title: 'PP1 entrance for 2025–26', when: '21 April', kind: 'Admissions' },
    ],
  },
  {
    year: '2024',
    items: [
      { mediaId: '8Jkw1AppRAI', title: 'Maths Club Day', when: 'December', kind: 'Clubs' },
      { mediaId: 'N1ZEDA9_fiU', title: 'World Soil Day', when: '5 December', kind: 'Learning' },
      { mediaId: 'J5UFmUDJfn0', title: 'World Children’s Day', when: 'November', kind: 'Celebration' },
      { mediaId: 'NkQReaaAxCI', title: 'KG Rhymes Day', when: '29 October', kind: 'Performance' },
      { mediaId: 'ETESeeaVizA', title: 'Postal Day letter writing', when: '9 October', kind: 'Learning' },
      { mediaId: 'M1zcsgJ8Jc8', title: 'Field trip', when: 'October', kind: 'Trips' },
      { mediaId: 'taa664uMVmU', title: '7th Sports Day', when: '26 August', kind: 'Sports' },
    ],
  },
  {
    year: '2023',
    items: [
      { mediaId: 'HDbz1BTR9n4', title: 'English skit at the 5th Annual Day', when: 'May', kind: 'Performance' },
    ],
  },
];

export const classOptions = [
  'Nursery',
  'PP1',
  'PP2',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Not sure yet',
] as const;
