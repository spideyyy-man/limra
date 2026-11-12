import { useMemo, useRef, useState, type CSSProperties } from 'react';
import { Play } from 'lucide-react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../animations/gsap';
import { useReveal } from '../animations/useReveal';
import { galleryFilters, galleryOrder } from '../../data/content';
import { getMedia, media, type MediaCategory } from '../../data/media';
import { school } from '../../data/site';
import { MediaImage } from '../ui/MediaImage';
import { useOpenVideo } from '../ui/videoContext';

export function LearningGallery() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState('all');
  const openVideo = useOpenVideo();
  useReveal(root);

  const items = useMemo(
    () => (filter === 'all' ? galleryOrder.map(getMedia) : media[filter as MediaCategory]),
    [filter],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>('.gallery-tile', grid.current);
        gsap.set(items, { autoAlpha: 0, y: 44 });
        ScrollTrigger.batch(items, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.08 }),
        });
      });
      ScrollTrigger.refresh();
    },
    { scope: grid, dependencies: [filter], revertOnUpdate: true },
  );

  return (
    <section id="learning" ref={root} aria-labelledby="learning-title" className="py-(--section)">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="learning-title" data-reveal="lines" className="t-h2 lg:col-span-8">
            Learning Happens Everywhere.
          </h2>
          <p className="max-w-[38ch] lg:col-span-4 lg:pb-3">
            Every picture here comes from the school’s YouTube channel. Select one to watch the film.
          </p>
        </div>

        <div role="group" aria-label="Filter films by activity" className="mt-10 flex flex-wrap gap-x-6 gap-y-1 lg:mt-14">
          {galleryFilters.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={filter === option.key}
              onClick={() => setFilter(option.key)}
              className={`min-h-11 border-b-2 font-medium transition-colors ${
                filter === option.key ? 'border-royal text-royal' : 'border-transparent text-graphite hover:text-charcoal'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div ref={grid} key={filter} className="gallery-grid mt-8">
          {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="gallery-tile group text-left"
                  style={{ '--ratio': item.ratio } as CSSProperties}
                  onClick={() => openVideo(item)}
                  aria-label={`Play film: ${item.title}`}
                >
                  <span className="relative block h-full overflow-hidden">
                    <MediaImage
                      item={item}
                      decorative
                      className="h-full w-full transition-transform duration-700 ease-gentle group-hover:scale-[1.05]"
                    />
                    <span
                      className="gallery-caption absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 text-[0.95rem] leading-snug font-semibold text-ivory md:p-4"
                      style={{ background: 'linear-gradient(to top, rgb(16 22 58 / 0.85), transparent)', paddingTop: '3rem' }}
                    >
                      {item.title}
                      <Play aria-hidden className="mb-0.5 shrink-0" size={18} fill="currentColor" />
                    </span>
                  </span>
                </button>
          ))}
        </div>

        <p className="mt-10">
          <a href={school.youtubeUrl} target="_blank" rel="noreferrer" className="btn btn-royal">
            See every film on YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
