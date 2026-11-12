import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../animations/gsap';
import { useReveal } from '../animations/useReveal';
import { featuredMilestones, milestoneYears } from '../../data/content';
import { getMedia, type MediaItem } from '../../data/media';
import { MediaImage } from '../ui/MediaImage';
import { useOpenVideo } from '../ui/videoContext';

const FEATURE_LAYOUT = [
  'lg:col-span-6',
  'lg:col-span-2 lg:mt-24',
  'lg:col-span-4 lg:self-end',
];

type Mover = (value: number) => void;

export function Milestones() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const movers = useRef<{ x: Mover; y: Mover } | null>(null);
  const [hovered, setHovered] = useState<MediaItem | null>(null);
  const openVideo = useOpenVideo();
  useReveal(root);

  useGSAP(
    () => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || !preview.current) return;
      movers.current = {
        x: gsap.quickTo(preview.current, 'x', { duration: 0.45, ease: 'power3' }),
        y: gsap.quickTo(preview.current, 'y', { duration: 0.45, ease: 'power3' }),
      };
    },
    { scope: root },
  );

  return (
    <section id="milestones" ref={root} aria-labelledby="milestones-title" className="py-(--section)">
      <div className="shell">
        <h2 id="milestones-title" data-reveal="lines" className="t-h2">
          Every Milestone Matters.
        </h2>

        <ul className="mt-12 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {featuredMilestones.map((milestone, index) => {
            const item = getMedia(milestone.mediaId);
            return (
              <li key={milestone.mediaId} className={FEATURE_LAYOUT[index]}>
                <button type="button" className="group block w-full text-left" onClick={() => openVideo(item)}>
                  <span
                    data-reveal="image"
                    className={`block overflow-hidden ${item.ratio < 1 ? 'mx-auto max-w-64 lg:max-w-none' : ''}`}
                    style={{ aspectRatio: item.ratio }}
                  >
                    <MediaImage item={item} className="h-full w-full transition-transform duration-700 ease-gentle group-hover:scale-[1.04]" />
                  </span>
                  <span className="t-h3 mt-4 block !text-[clamp(1.4rem,2vw,2rem)]">{milestone.title}</span>
                  <span className="text-graphite">{milestone.when}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div
          className="mt-20 lg:mt-32"
          onMouseMove={(event) => {
            movers.current?.x(event.clientX + 28);
            movers.current?.y(event.clientY - 130);
          }}
          onMouseLeave={() => setHovered(null)}
        >
          {milestoneYears.map((group) => (
            <div key={group.year} className="grid gap-4 lg:grid-cols-12 lg:gap-8 [&+&]:mt-14">
              <p className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-none lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
                {group.year}
              </p>
              <ul className="lg:col-span-9">
                {group.items.map((entry) => {
                  const item = getMedia(entry.mediaId);
                  return (
                    <li key={entry.mediaId} className="border-t border-line last:border-b">
                      <button
                        type="button"
                        onClick={() => openVideo(item)}
                        onMouseEnter={() => setHovered(item)}
                        className="group flex w-full items-center gap-4 py-4 text-left transition-[padding,color] duration-400 ease-gentle hover:text-royal md:grid md:grid-cols-[9rem_minmax(0,1fr)_8rem] md:gap-6 md:hover:pl-4 lg:py-5"
                      >
                        <span className="touch-only size-14 shrink-0 overflow-hidden rounded-full">
                          <MediaImage item={item} decorative className="h-full w-full" />
                        </span>
                        <span className="order-2 min-w-0 flex-1 md:order-none md:contents">
                          <span className="block text-[0.95rem] text-graphite group-hover:text-royal md:text-base">{entry.when}</span>
                          <span className="block text-[1.2rem] leading-snug font-medium md:text-[1.4rem]">{entry.title}</span>
                          <span className="hidden text-right text-graphite group-hover:text-royal md:block">{entry.kind}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={preview}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-40 w-56 overflow-hidden transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
        style={{ aspectRatio: hovered?.ratio ?? 1 }}
      >
        {hovered && <MediaImage key={hovered.id} item={hovered} decorative eager className="h-full w-full" />}
      </div>
    </section>
  );
}
