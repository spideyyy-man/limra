/**
 * Media manifest. Every entry points at a post on the school's own public
 * YouTube channel or Instagram profile. Nothing is rehosted: thumbnails load
 * from YouTube and playback uses YouTube's embed player.
 *
 * Run `npm run verify:media` to re-check that every URL still resolves.
 *
 * Deliberately left out: videos whose thumbnail or opening frame shows a
 * child's full name on screen (several Ramadan recitations, for example).
 * The list is in CONTENT_VERIFICATION.md.
 */

export type MediaCategory =
  | 'hero'
  | 'classroom'
  | 'creativity'
  | 'sports'
  | 'fieldTrips'
  | 'annualDay'
  | 'studentActivities'
  | 'achievements';

export type MediaPlatform = 'youtube' | 'instagram';

export type VerificationStatus =
  /** URL resolves, embedding allowed, thumbnail and published title reviewed. */
  | 'verified'
  /** URL recorded from the public profile, but the content sits behind a login wall. */
  | 'link-only';

export interface MediaItem {
  id: string;
  /** Caption written for this site. */
  title: string;
  /** Title exactly as the school published it. */
  sourceTitle: string;
  category: MediaCategory;
  platform: MediaPlatform;
  orientation: 'landscape' | 'portrait';
  /** Width / height of the real picture inside YouTube's thumbnail. */
  ratio: number;
  /** The thumbnail has black bars or blurred sides that must be cropped away. */
  matted: boolean;
  originalUrl: string;
  thumbnailUrl: string | null;
  embedUrl: string | null;
  description: string;
  alt: string;
  /** ISO date YouTube reports for the upload. */
  published: string | null;
  verificationStatus: VerificationStatus;
}

type Thumb = 'maxresdefault' | 'sddefault' | 'hqdefault' | 'oardefault';

interface YouTubeSeed {
  id: string;
  title: string;
  sourceTitle: string;
  category: MediaCategory;
  short?: boolean;
  thumb: Thumb;
  description: string;
  alt: string;
  published: string;
  /** Measured picture ratio, when the thumbnail carries bars or blurred sides. */
  ratio?: number;
}

const TALL = 9 / 16;

function youtube(seed: YouTubeSeed): MediaItem {
  const portrait = seed.short === true;
  return {
    id: seed.id,
    title: seed.title,
    sourceTitle: seed.sourceTitle,
    category: seed.category,
    platform: 'youtube',
    orientation: portrait || (seed.ratio ?? 2) < 1 ? 'portrait' : 'landscape',
    ratio: seed.ratio ?? (portrait ? 4 / 5 : 16 / 9),
    matted: seed.ratio !== undefined,
    originalUrl: portrait
      ? `https://www.youtube.com/shorts/${seed.id}`
      : `https://www.youtube.com/watch?v=${seed.id}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${seed.id}/${seed.thumb}.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${seed.id}?rel=0&playsinline=1`,
    description: seed.description,
    alt: seed.alt,
    published: seed.published,
    verificationStatus: 'verified',
  };
}

export const media: Record<MediaCategory, MediaItem[]> = {
  hero: [
    youtube({
      id: 'bveIGLNg0dY',
      title: 'Out on skates under the trees',
      sourceTitle: 'Limra skl 25-26',
      category: 'hero',
      thumb: 'maxresdefault',
      description: 'Children in helmets and skates on a tree-lined road, with teachers close by.',
      alt: 'Limra children on roller skates on a tree-lined road while teachers look on',
      published: '2025-04-30',
    }),
  ],
  classroom: [
    youtube({
      id: 'Lns4FBym7yc',
      title: 'At the keyboard',
      sourceTitle: 'March 1, 2025',
      category: 'classroom',
      thumb: 'maxresdefault',
      description: 'Students working side by side at computers.',
      alt: 'Girls in pink headscarves working at computers in a school lab',
      published: '2025-03-01',
    }),
    youtube({
      id: 'Q37rb89ZDIg',
      ratio: 1.773,
      title: 'Sorting by colour',
      sourceTitle: 'class Activity',
      category: 'classroom',
      thumb: 'sddefault',
      description: 'A young child sorting coloured balls into matching bowls.',
      alt: 'Seen from above, a child in a white cap sorts coloured balls into bowls on the floor',
      published: '2024-01-17',
    }),
    youtube({
      id: 'U3JLyTcvWvo',
      title: 'Travel and safety',
      sourceTitle: 'Limra school in madurai Villapuram',
      category: 'classroom',
      short: true,
      thumb: 'oardefault',
      description: 'A classroom activity on travel and safety.',
      alt: 'A boy in a white cap holds up a yellow card during a classroom activity',
      published: '2025-08-20',
    }),
    youtube({
      id: 'IXwUPTv-dtQ',
      ratio: 0.457,
      title: 'A first puzzle at the PP1 entrance',
      sourceTitle: 'LIMRA SCHOOL ENTRANCE25-26',
      category: 'classroom',
      short: true,
      thumb: 'oardefault',
      description: 'A young child fitting wooden cylinders into a block. The on-screen note dates the PP1 entrance to 21.04.25.',
      alt: 'A small child fits wooden cylinders into a wooden block on a patterned rug',
      published: '2025-04-22',
    }),
    youtube({
      id: 'oFhgWNziMok',
      ratio: 0.564,
      title: 'Time with a book',
      sourceTitle: 'Limra skl 2025-26',
      category: 'classroom',
      short: true,
      thumb: 'oardefault',
      description: 'A student reading at a desk.',
      alt: 'A girl in a pink headscarf reads a book at her desk',
      published: '2025-08-20',
    }),
    youtube({
      id: 'XBZXgHI9nBk',
      ratio: 0.666,
      title: 'A lesson on the lungs',
      sourceTitle: 'Limra Skl 25-26',
      category: 'classroom',
      short: true,
      thumb: 'oardefault',
      description: 'A student presenting a paper model of the lungs. The on-screen date reads 1.08.2025.',
      alt: 'A smiling girl holds a red paper model of a pair of lungs',
      published: '2025-08-20',
    }),
  ],
  creativity: [
    youtube({
      id: 'feWuoC1XyMs',
      ratio: 1.35,
      title: 'Saturday craft time in KG',
      sourceTitle: 'Limra Nursery and primary school Saturday KG craft time.',
      category: 'creativity',
      short: true,
      thumb: 'oardefault',
      description: 'Kindergarten children folding and sticking paper on a shared sheet.',
      alt: 'Children lean over a large orange sheet, folding and sticking paper shapes',
      published: '2024-11-15',
    }),
    youtube({
      id: 'NkQReaaAxCI',
      ratio: TALL,
      title: 'KG Rhymes Day',
      sourceTitle: 'Limra KG Rhymes  day.29.10.24',
      category: 'creativity',
      short: true,
      thumb: 'oardefault',
      description: 'A kindergarten child reciting at the microphone in front of a painted rainbow.',
      alt: 'A small girl in a purple dress speaks into a microphone in front of a painted rainbow',
      published: '2024-10-29',
    }),
    youtube({
      id: 'B0lsYblw9zM',
      ratio: 1.343,
      title: 'Black and White Day',
      sourceTitle: 'LIMRA Black&White day',
      category: 'creativity',
      short: true,
      thumb: 'oardefault',
      description: 'A colour-themed day display in black and white.',
      alt: 'A classroom display of black and white objects, including a toy monkey',
      published: '2024-10-23',
    }),
    youtube({
      id: 'YG-JcuJ7fx0',
      ratio: 0.856,
      title: 'Brown Colour Day',
      sourceTitle: 'Limra Nursery & Primary School Madurai Brown colour day 2024.',
      category: 'creativity',
      short: true,
      thumb: 'sddefault',
      description: 'Lunch boxes full of brown foods, arranged for a colour-themed day.',
      alt: 'Open tiffin boxes of brown foods arranged in a circle on a white table',
      published: '2024-12-05',
    }),
  ],
  sports: [
    youtube({
      id: 'taa664uMVmU',
      ratio: 2.06,
      title: 'Racing with cushions at the 7th Sports Day',
      sourceTitle: '7th sports day 2024 Limra School Madurai',
      category: 'sports',
      thumb: 'maxresdefault',
      description: 'Rows of young children carrying bright cushions across a marked field.',
      alt: 'Rows of young children hug bright red and yellow cushions on a marked sports field',
      published: '2024-09-20',
    }),
    youtube({
      id: '47mZFOfvUEM',
      ratio: 2.06,
      title: 'Through the tunnel',
      sourceTitle: 'September 14, 2024',
      category: 'sports',
      thumb: 'maxresdefault',
      description: 'Children moving together inside a blue fabric tunnel on the running track.',
      alt: 'Children shuffle together under a blue fabric tunnel on a red running track',
      published: '2024-09-14',
    }),
    youtube({
      id: 'kFJb-lzdcaE',
      ratio: 2.06,
      title: 'Mothers and children on the track',
      sourceTitle: '7th sports day Limra  skl Madurai',
      category: 'sports',
      thumb: 'maxresdefault',
      description: 'A relay-style game on the track at the 7th Sports Day.',
      alt: 'Women and small children take part in a game on a red running track',
      published: '2024-09-20',
    }),
    youtube({
      id: 'Qr5ZDrdzNIs',
      ratio: TALL,
      title: 'Game time at the park',
      sourceTitle: 'LIMRA SKL25-26',
      category: 'sports',
      short: true,
      thumb: 'oardefault',
      description: 'A student spinning a basketball during outdoor play.',
      alt: 'A girl in a pink headscarf balances a basketball outdoors',
      published: '2026-03-07',
    }),
  ],
  fieldTrips: [
    youtube({
      id: 'M1zcsgJ8Jc8',
      ratio: TALL,
      title: 'Out on a field trip',
      sourceTitle: 'Limra School Madurai field trip',
      category: 'fieldTrips',
      short: true,
      thumb: 'oardefault',
      description: 'Students gathered together on a brick path during a field trip.',
      alt: 'A long group of students in pink headscarves sits together on a brick path, seen from above',
      published: '2024-10-10',
    }),
    youtube({
      id: 'OF9mNMXiWS0',
      ratio: TALL,
      title: 'A day away from the desk',
      sourceTitle: 'Limra school Madurai Field Trip',
      category: 'fieldTrips',
      short: true,
      thumb: 'oardefault',
      description: 'Moments from a school field trip, including a slide at a park.',
      alt: 'A collage of children on a slide and laughing together outdoors',
      published: '2024-10-10',
    }),
  ],
  annualDay: [
    youtube({
      id: 'HDbz1BTR9n4',
      ratio: 1.778,
      title: 'English skit at the 5th Annual Day',
      sourceTitle: '014 English Skit | Limra School Madurai 5th Annual Day - 2023',
      category: 'annualDay',
      thumb: 'hqdefault',
      description: 'Students on stage dressed as social media apps.',
      alt: 'Three children on stage wearing costumes shaped like app icons',
      published: '2023-05-02',
    }),
  ],
  studentActivities: [
    youtube({
      id: '7bc16R8awG4',
      title: 'Water electrolysis',
      sourceTitle: 'Limra Nursery and  Primary school science experiment time 2024',
      category: 'studentActivities',
      short: true,
      thumb: 'sddefault',
      ratio: TALL,
      description: 'Students crowding around a water electrolysis experiment.',
      alt: 'Children lean in around an experiment, with the caption Water Electrolysis Experiment',
      published: '2024-11-15',
    }),
    youtube({
      id: 'qlHoqxGGYc4',
      title: 'How well do disinfectants work?',
      sourceTitle: 'How well do disinfectants works ?',
      category: 'studentActivities',
      thumb: 'sddefault',
      ratio: TALL,
      description: 'A student presenting a science project at a display board.',
      alt: 'A girl stands in front of a yellow and blue science project board',
      published: '2024-01-18',
    }),
    youtube({
      id: '6cVdtoVGeKc',
      title: 'English Club',
      sourceTitle: 'LIMRA NURSERY PRIMARY SCHOOL English Club 2024.',
      category: 'studentActivities',
      short: true,
      thumb: 'sddefault',
      ratio: TALL,
      description: 'Young students playing a language game together in a circle.',
      alt: 'Children in bright uniforms stand together around a purple hoop on the floor',
      published: '2024-10-20',
    }),
    youtube({
      id: '5TUXzHT9qwQ',
      ratio: 0.473,
      title: 'Thirukkural at Tamil Mandram',
      sourceTitle: 'Limra Nursery and primary school Tamil mandram Thirukkural.',
      category: 'studentActivities',
      short: true,
      thumb: 'oardefault',
      description: 'A student reciting Thirukkural in front of the Tamil literary association banner.',
      alt: 'A girl in a pink headscarf recites in front of a red Tamil banner',
      published: '2024-11-15',
    }),
    youtube({
      id: 'aq4Xq9RO8x4',
      ratio: 0.499,
      title: 'Tamil quiz time',
      sourceTitle: 'Limra Nursery and primary school Tamil Quiz time.',
      category: 'studentActivities',
      short: true,
      thumb: 'oardefault',
      description: 'Students lined up for a Tamil quiz.',
      alt: 'Students stand in a line facing a quiz host in front of a Tamil banner',
      published: '2024-11-15',
    }),
    youtube({
      id: '8Jkw1AppRAI',
      ratio: 1,
      title: 'Maths Club Day',
      sourceTitle: 'Maths Club  Day2024',
      category: 'studentActivities',
      short: true,
      thumb: 'oardefault',
      description: 'A student speaking for National Mathematics Day.',
      alt: 'A boy in school uniform speaks against a backdrop of geometry tools',
      published: '2024-12-29',
    }),
    youtube({
      id: 'N1ZEDA9_fiU',
      ratio: TALL,
      title: 'World Soil Day',
      sourceTitle: 'Limra  Nursery and primary school today act Madurai',
      category: 'studentActivities',
      short: true,
      thumb: 'oardefault',
      description: 'Two students speaking for World Soil Day, 5 December.',
      alt: 'Two girls in pink headscarves speak together under the title World Soil Day',
      published: '2024-12-24',
    }),
    youtube({
      id: 'rmrqDoQuP4Y',
      ratio: 0.629,
      title: 'Taking the oath together',
      sourceTitle: 'Limra skl 3/07/25',
      category: 'studentActivities',
      short: true,
      thumb: 'oardefault',
      description: 'Students holding placards and taking an oath together on 3 July 2025.',
      alt: 'A group of students hold up placards, with the caption Let’s take oath',
      published: '2025-08-20',
    }),
    youtube({
      id: 'ETESeeaVizA',
      ratio: TALL,
      title: 'Writing letters on Postal Day',
      sourceTitle: 'October 9, 2024',
      category: 'studentActivities',
      short: true,
      thumb: 'oardefault',
      description: 'A collage of students writing letters for Postal Day, dated 9/10/24 on screen.',
      alt: 'A collage of children bent over their desks writing letters',
      published: '2024-10-09',
    }),
    youtube({
      id: 'MdWl_KuWQuU',
      ratio: 0.842,
      title: 'Asking parents about Olympic Day',
      sourceTitle: 'LIMRA NURSERY &  PRIMARY SKL OLIMPIC DAY',
      category: 'studentActivities',
      short: true,
      thumb: 'oardefault',
      description: 'A student holding a microphone and interviewing a parent about International Olympic Day.',
      alt: 'A student holds a microphone towards a parent seated at a table',
      published: '2025-08-20',
    }),
    youtube({
      id: 'xIWtwwLbTQw',
      ratio: 1.768,
      title: 'Voices together',
      sourceTitle: 'March 16, 2024',
      category: 'studentActivities',
      thumb: 'sddefault',
      description: 'Boys in caps and blazers singing or reciting together.',
      alt: 'A group of boys in white caps and navy blazers sing together',
      published: '2024-03-16',
    }),
    youtube({
      id: 'J5UFmUDJfn0',
      title: 'World Children’s Day',
      sourceTitle: "Limra Nursery &Primary School  Madurai. World children's day",
      category: 'studentActivities',
      thumb: 'sddefault',
      ratio: TALL,
      description: 'A student speaking on camera for World Children’s Day.',
      alt: 'A boy in a grey hooded jacket speaks to the camera in a classroom',
      published: '2024-11-20',
    }),
  ],
  achievements: [
    youtube({
      id: 'DGjGlqKYIMY',
      title: 'State-level Tamil speech',
      sourceTitle: 'Limra Nursery Primary School state level Tamil speech 2024',
      category: 'achievements',
      thumb: 'sddefault',
      ratio: TALL,
      description: 'A student delivering a Tamil speech. The title says state level but does not state a result.',
      alt: 'A boy in a white cap and school ID delivers a speech with his arms raised',
      published: '2024-12-10',
    }),
    youtube({
      id: 'z36Z2JMDAPM',
      ratio: 1.778,
      title: 'NSF Winner 2024',
      sourceTitle: 'nimra nursing Primary School Madurai.          NSF Winner 2024',
      category: 'achievements',
      thumb: 'sddefault',
      description: 'A stage presentation, published by the school under the title NSF Winner 2024.',
      alt: 'A group of men on a stage at an award presentation',
      published: '2024-11-21',
    }),
    youtube({
      id: 'GmRfpVKjSGk',
      ratio: 2.06,
      title: 'Prize-giving at the 7th Sports Day',
      sourceTitle: '7th LIMRA SPORTS DAY 26.8.24',
      category: 'achievements',
      thumb: 'maxresdefault',
      description: 'Students and guests at the Sports Day prize table on 26 August 2024.',
      alt: 'Two students wearing sashes walk with guests past a table of trophies',
      published: '2024-09-20',
    }),
  ],
};

/**
 * Public Instagram posts. A login wall hides captions and playback, so they are
 * recorded for follow-up and not used as content on the site.
 */
export const instagramPosts: MediaItem[] = [
  ['p', 'C5kWGPZPFiO', '2024-04-09'],
  ['reel', 'C5Tu5KEvoXC', '2024-04-03'],
  ['p', 'C5TuwtDvWib', '2024-04-03'],
  ['reel', 'C5TuT2CPOxI', '2024-04-03'],
  ['reel', 'C5Tt0rVPws9', '2024-04-03'],
  ['reel', 'C5TtoLEPHlM', '2024-04-03'],
  ['reel', 'C5Tte7zvKZZ', '2024-04-03'],
  ['reel', 'C5TtPVrvbjQ', '2024-04-03'],
  ['reel', 'C5TtAxYvjtJ', '2024-04-03'],
  ['reel', 'C5TsldzPfpD', '2024-04-03'],
  ['reel', 'C4Qnc5lPwWM', '2024-03-08'],
  ['p', 'C4NSfEbPbdH', '2024-03-07'],
].map(([kind, code, published]) => ({
  id: code,
  title: 'Instagram post from @limraschool',
  sourceTitle: `${kind === 'p' ? 'Photo' : 'Video'} by Limra School on ${published}`,
  category: 'studentActivities' as const,
  platform: 'instagram' as const,
  orientation: 'portrait' as const,
  ratio: 4 / 5,
  matted: false,
  originalUrl: `https://www.instagram.com/${kind}/${code}/`,
  thumbnailUrl: null,
  embedUrl: null,
  description: 'Caption not readable without an Instagram login.',
  alt: '',
  published,
  verificationStatus: 'link-only' as const,
}));

export const allMedia: MediaItem[] = Object.values(media).flat();

const byId = new Map(allMedia.map((item) => [item.id, item]));

export function getMedia(id: string): MediaItem {
  const item = byId.get(id);
  if (!item) throw new Error(`Unknown media id: ${id}`);
  return item;
}
