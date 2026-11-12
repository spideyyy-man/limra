import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../animations/gsap';
import { useReveal } from '../animations/useReveal';
import { traits } from '../../data/content';
import { getMedia } from '../../data/media';
import { MediaImage } from '../ui/MediaImage';

export function Potential() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-trait]', root.current).forEach((el, index) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 58%',
            end: 'bottom 58%',
            onToggle: (self) => {
              if (self.isActive) setActive(index);
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="potential-title" className="bg-royal-deep py-(--section) text-ivory lg:py-0">
      <div className="shell lg:grid lg:grid-cols-2 lg:gap-16">
        <div className="sticky top-0 hidden h-svh items-end justify-center pt-24 lg:flex">
          <div className="arch relative aspect-[9/16] h-[calc(100svh-7rem)] max-h-[58rem] bg-royal">
            {traits.map((trait, index) => (
              <div
                key={trait.key}
                className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-gentle ${
                  active === index ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
                }`}
              >
                <MediaImage item={getMedia(trait.mediaId)} className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:py-(--section)">
          <h2 id="potential-title" data-reveal="lines" className="t-h2">
            Curiosity Becomes Confidence.
          </h2>
          <ol className="mt-14 lg:mt-24">
            {traits.map((trait, index) => (
              <li
                key={trait.key}
                data-trait
                className="grid grid-cols-[minmax(0,5fr)_minmax(0,8fr)] items-end gap-5 border-t border-ivory/25 py-8 lg:block lg:min-h-[62svh] lg:py-14"
              >
                <div className="arch aspect-[9/16] bg-royal lg:hidden">
                  <MediaImage item={getMedia(trait.mediaId)} className="h-full w-full" />
                </div>
                <div>
                  <h3 className={`t-h3 transition-colors duration-500 max-lg:text-[clamp(1.3rem,6vw,1.75rem)] lg:text-[clamp(2.5rem,4.4vw,4.75rem)] ${active === index ? 'lg:text-gold' : ''}`}>
                    {trait.title}
                  </h3>
                  <p className="mt-3 max-w-[38ch] lg:mt-6 lg:text-[1.25rem] lg:leading-normal">{trait.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
