import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useReveal } from '../animations/useReveal';
import { dayStages } from '../../data/content';
import { getMedia } from '../../data/media';
import { MediaImage } from '../ui/MediaImage';

/** Native horizontal scroll, so touch, trackpad and keyboard all behave as expected. */
export function DayAtLimra() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  useReveal(root);

  const update = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? el.scrollLeft / max : 1;
    if (bar.current) bar.current.style.transform = `scaleX(${0.08 + progress * 0.92})`;
    const next = { start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 };
    setEnds((current) => (current.start === next.start && current.end === next.end ? current : next));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const step = (direction: 1 | -1) => {
    const el = strip.current;
    const card = el?.querySelector('li');
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: 'smooth' });
  };

  return (
    <section id="school-life" ref={root} aria-labelledby="day-title" className="overflow-hidden bg-sage py-(--section)">
      <div className="shell flex flex-wrap items-end justify-between gap-8">
        <div>
          <h2 id="day-title" data-reveal="lines" className="t-h2">
            A day at Limra
          </h2>
          <p className="mt-4 max-w-[46ch] text-graphite">
            A picture of school life told in six parts, drawn from the school’s films. It isn’t a timetable.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous part of the day"
            disabled={ends.start}
            onClick={() => step(-1)}
            className="grid size-13 place-items-center rounded-full border-[1.5px] border-charcoal transition-opacity disabled:opacity-30"
          >
            <ArrowLeft aria-hidden size={22} />
          </button>
          <button
            type="button"
            aria-label="Next part of the day"
            disabled={ends.end}
            onClick={() => step(1)}
            className="grid size-13 place-items-center rounded-full border-[1.5px] border-charcoal transition-opacity disabled:opacity-30"
          >
            <ArrowRight aria-hidden size={22} />
          </button>
        </div>
      </div>

      <div className="shell mt-10 lg:mt-14">
        <div className="h-[3px] bg-charcoal/15">
          <div ref={bar} className="h-full origin-left bg-royal" style={{ transform: 'scaleX(0.08)' }} />
        </div>
      </div>

      <ol
        ref={strip}
        tabIndex={0}
        aria-label="Six parts of a day at Limra. Scroll sideways to see more."
        onScroll={update}
        className="film-strip mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-pl-(--gutter) px-(--gutter) pb-2"
      >
        {dayStages.map((stage, index) => (
          <li key={stage.key} className="w-[min(76vw,25rem)] shrink-0 snap-start">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[2.1rem] leading-none text-royal">{index + 1}</span>
              <h3 className="t-h3">{stage.title}</h3>
            </div>
            <div className="arch mt-5 aspect-[4/5] bg-paper">
              <MediaImage item={getMedia(stage.mediaId)} className="h-full w-full" />
            </div>
            <p className="mt-4 max-w-[32ch]">{stage.line}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
