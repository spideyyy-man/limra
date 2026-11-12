import type { RefObject } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from './gsap';

const ONCE = { start: 'top 86%', once: true } as const;

/**
 * Scroll reveals for one section. Markup opts in with data attributes:
 *   data-reveal="lines"   headline rises line by line behind a mask
 *   data-reveal="image"   picture wipes up from its base
 *   data-reveal="group"   direct children arrive in sequence
 *   data-parallax="-8"    drifts by that yPercent across the section's scroll
 *
 * Nothing is hidden in CSS, so content stays visible if scripts fail, and
 * reduced-motion users skip all of it.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]', root).forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115,
                duration: 1.15,
                ease: 'power4.out',
                stagger: 0.1,
                scrollTrigger: { trigger: el, ...ONCE },
              }),
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="image"]', root).forEach((el) => {
          const trigger = { trigger: el, ...ONCE };
          gsap.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.35,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: trigger,
            },
          );
          const img = el.querySelector('img');
          if (img) {
            gsap.from(img, { scale: 1.18, duration: 1.7, ease: 'power3.out', scrollTrigger: trigger });
          }
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="group"]', root).forEach((el) => {
          gsap.from(el.children, {
            y: 36,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.09,
            scrollTrigger: { trigger: el, ...ONCE },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-parallax]', root).forEach((el) => {
          gsap.to(el, {
            yPercent: Number(el.dataset.parallax),
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
      });

      void document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope },
  );
}
