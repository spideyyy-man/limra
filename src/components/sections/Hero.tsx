import { useRef } from 'react';
import { Play } from 'lucide-react';
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from '../animations/gsap';
import { getMedia } from '../../data/media';
import { ADMISSIONS_ID, school } from '../../data/site';
import { Logo } from '../ui/Logo';
import { MediaImage } from '../ui/MediaImage';
import { useOpenVideo } from '../ui/videoContext';

const film = getMedia('bveIGLNg0dY');

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const openVideo = useOpenVideo();

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // The picture begins as the dome window from the crest, then opens to fill the screen.
        const narrow = window.innerWidth < 768;
        const side = narrow ? 13 : 34;
        const top = narrow ? 25 : 21;
        const radius = (window.innerWidth * (100 - side * 2)) / 200;
        const navBar = document.querySelector('[data-nav-bar]');

        gsap.set('[data-hero-frame]', { clipPath: `inset(${top}% ${side}% 0% ${side}% round ${radius}px ${radius}px 0px 0px)` });
        gsap.set('[data-hero-image]', { scale: 1.32 });
        gsap.set('[data-hero-shade]', { opacity: 0 });
        gsap.set('[data-hero-crest]', { autoAlpha: 1 });
        gsap.set('[data-hero-heading]', { autoAlpha: 0 });
        gsap.set('[data-hero-rest] > *', { autoAlpha: 0, y: 22 });
        gsap.set(navBar, { autoAlpha: 0, y: -12 });

        let split: SplitText | undefined;
        let cancelled = false;

        const play = () => {
          if (cancelled) return;
          split = SplitText.create('[data-hero-heading]', { type: 'lines', mask: 'lines', linesClass: 'split-line' });
          gsap
            .timeline({ onComplete: () => split?.revert() })
            .to('[data-hero-frame]', { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', duration: 1.6, ease: 'power4.inOut', clearProps: 'clipPath' }, 0.25)
            .to('[data-hero-image]', { scale: 1, duration: 2.1, ease: 'power3.inOut' }, 0.25)
            .to('[data-hero-shade]', { opacity: 1, duration: 1.1, ease: 'none' }, 0.8)
            .to('[data-hero-crest]', { autoAlpha: 0, y: -28, duration: 0.55, ease: 'power2.in' }, 0.45)
            .set('[data-hero-heading]', { autoAlpha: 1 }, 1.05)
            .from(split.lines, { yPercent: 115, duration: 1.2, stagger: 0.11, ease: 'power4.out' }, 1.05)
            .to('[data-hero-rest] > *', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, 1.6)
            .to(navBar, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'all' }, 1.7);
        };

        // Open the arch on the real photograph, not on an empty frame.
        const image = section.querySelector('img');
        const loaded = new Promise<void>((resolve) => {
          if (!image || image.complete) return resolve();
          image.addEventListener('load', () => resolve(), { once: true });
          image.addEventListener('error', () => resolve(), { once: true });
        });
        const fonts = document.fonts.load('400 48px "Young Serif"');
        const patience = new Promise((resolve) => setTimeout(resolve, 2500));
        void Promise.race([Promise.all([loaded, fonts]), patience]).then(play);

        gsap.to('[data-hero-parallax]', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
        });

        return () => {
          cancelled = true;
          split?.revert();
        };
      });

      void document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative h-svh min-h-[38rem] overflow-hidden bg-ivory text-ivory">
      <div data-hero-frame className="absolute inset-0 overflow-hidden bg-royal-deep">
        <div data-hero-parallax className="absolute inset-x-0 -top-[10%] h-[116%]">
          <div data-hero-image className="h-full w-full">
            <MediaImage item={film} eager className="h-full w-full" />
          </div>
        </div>
        <div
          data-hero-shade
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgb(16 22 58 / 0.94) 0%, rgb(16 22 58 / 0.74) 46%, rgb(16 22 58 / 0.2) 78%, rgb(16 22 58 / 0.62) 100%)',
          }}
        />
      </div>

      <div data-hero-crest className="invisible absolute inset-x-0 top-[5%] flex justify-center">
        <Logo size={92} />
      </div>

      <div className="shell relative flex h-full flex-col justify-end pt-24 pb-8 md:pb-12">
        <h1 data-hero-heading className="t-hero max-w-[11.5em]">
          Beyond the Classroom.
          <br />
          Into Possibility.
        </h1>

        <div data-hero-rest className="mt-6 flex flex-col gap-6 md:mt-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="t-lede max-w-[32ch]">Every child has a story. Every opportunity shapes a future.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#story" className="btn btn-gold">
                Explore Limra
              </a>
              <a href={`#${ADMISSIONS_ID}`} className="btn btn-outline">
                Admissions enquiry
              </a>
            </div>
          </div>

          <button type="button" className="group flex items-center gap-4 text-left" onClick={() => openVideo(film)}>
            <span className="grid size-14 shrink-0 place-items-center rounded-full border-[1.5px] border-current transition-colors group-hover:bg-gold group-hover:text-charcoal">
              <Play aria-hidden size={20} fill="currentColor" />
            </span>
            <span className="leading-snug">
              <span className="block font-semibold">Watch this moment</span>
              <span className="block text-[0.95rem] text-ivory/85">{school.address.city}, from the school’s YouTube channel</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
