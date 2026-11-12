import type { EmblemName } from '../../data/content';

// lucide-react dropped brand marks in v1, so the two social icons live here.
export function YouTubeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.3V8.7l5.8 3.3-5.8 3.3Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}

const EMBLEMS: Record<EmblemName, string[]> = {
  // The first two and the star are drawn from the crest: open book, dome and minaret, star.
  book: ['M6 18c10-5 18-4 24 2 6-6 14-7 24-2v28c-10-5-18-4-24 2-6-6-14-7-24-2Z', 'M30 20v28'],
  dome: ['M12 50V32c0-8 7-11 12-20 5 9 12 12 12 20v18', 'M24 12V5', 'M46 50V20l3-7 3 7v30', 'M6 50h50'],
  track: ['M6 48a24 24 0 0 1 48 0', 'M15 48a15 15 0 0 1 30 0', 'M24 48a6 6 0 0 1 12 0'],
  spiral: ['M30 31c0-4 6-4 6 1s-8 8-13 3-3-15 5-18 21 5 19 17-16 20-27 15'],
  star: ['M30 8l6.5 14.5L52 24l-11.7 10.4L43.6 50 30 41.8 16.4 50l3.3-15.6L8 24l15.5-1.5Z'],
};

export function Emblem({ name, size = 56 }: { name: EmblemName; size?: number }) {
  return (
    <svg
      aria-hidden
      className="dim-emblem"
      viewBox="0 0 60 60"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {EMBLEMS[name].map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  );
}
