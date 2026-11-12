import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { dimensions } from '../../data/content';
import { getMedia } from '../../data/media';
import { useReveal } from '../animations/useReveal';
import { Emblem } from '../ui/Icons';
import { MediaImage } from '../ui/MediaImage';
import { useOpenVideo } from '../ui/videoContext';

export function Dimensions() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const openVideo = useOpenVideo();
  useReveal(root);

  return (
    <section id="growth" ref={root} aria-labelledby="growth-title" className="bg-paper py-(--section)">
      <div className="shell">
        <h2 id="growth-title" data-reveal="lines" className="t-h2 max-w-[12em]">
          Five dimensions of growth
        </h2>

        <ul className="dim-list mt-12 flex flex-col gap-1.5 lg:mt-20 lg:h-[min(46rem,82svh)] lg:flex-row">
          {dimensions.map((dimension, index) => {
            const item = getMedia(dimension.mediaId);
            const isActive = active === index;
            const bodyId = `dimension-${dimension.key}`;
            return (
              <li
                key={dimension.key}
                data-key={dimension.key}
                data-active={isActive}
                className="dim-panel relative overflow-hidden"
                style={{ background: dimension.tint, color: dimension.ink }}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setActive(index);
                }}
              >
                <h3 className="font-body">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={bodyId}
                    className="dim-toggle flex w-full items-center gap-4 p-5 text-left lg:absolute lg:inset-0 lg:z-10 lg:flex-col lg:items-start lg:justify-between lg:p-6"
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                  >
                    <Emblem name={dimension.emblem} />
                    <span className="dim-label t-h3 flex-1 lg:flex-none">{dimension.title}</span>
                    <ChevronDown aria-hidden className="dim-chevron lg:hidden" size={24} />
                  </button>
                </h3>

                <div id={bodyId} className="dim-body">
                  <div className="min-h-0 overflow-hidden lg:grid lg:h-full lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
                    <div className="flex flex-col justify-end gap-5 p-5 lg:p-9">
                      <p aria-hidden className="hidden font-display text-[clamp(2.1rem,3.3vw,3.75rem)] leading-none lg:block">
                        {dimension.title}
                      </p>
                      <p className="max-w-[40ch]">{dimension.description}</p>
                      <div>
                        <button
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          className="relative z-20 font-semibold underline underline-offset-4"
                          onClick={() => openVideo(item)}
                        >
                          Watch the film
                        </button>
                      </div>
                    </div>
                    <div className="dim-media aspect-[16/11] overflow-hidden lg:aspect-auto lg:h-full lg:pt-0">
                      <MediaImage item={item} className="h-full w-full" />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
