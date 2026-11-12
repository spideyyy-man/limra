import { useRef } from 'react';
import { useReveal } from '../animations/useReveal';
import { getMedia } from '../../data/media';
import { school } from '../../data/site';
import { Logo } from '../ui/Logo';
import { MediaImage } from '../ui/MediaImage';

export function Identity() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section id="story" ref={root} aria-labelledby="story-title" className="py-(--section)">
      <div className="shell">
        <h2 id="story-title" data-reveal="lines" className="t-h2 max-w-[13em]">
          More Than a School.
          <br />
          A Place to Grow.
        </h2>

        <div className="mt-14 grid gap-y-14 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <div data-reveal="image" className="arch aspect-[4/5] max-w-[34rem]">
              <MediaImage item={getMedia('taa664uMVmU')} className="h-full w-full" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p className="t-lede max-w-[34ch]">
              A childhood doesn’t happen in one room. At Limra it moves between the classroom, the computer lab, the playground,
              the stage and the field trip.
            </p>

            <div className="mt-12 grid items-start gap-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div data-parallax="-10" className="max-w-[15rem]">
                <div data-reveal="image" className="aspect-[4/5] overflow-hidden">
                  <MediaImage item={getMedia('NkQReaaAxCI')} className="h-full w-full" />
                </div>
              </div>
              <div className="max-w-[46ch] space-y-5">
                <p>
                  The school’s own films show what that looks like: a first rhyme at the microphone, children crowding round a
                  water electrolysis experiment, a whole field of families on Sports Day.
                </p>
                <p>
                  Marks are one measure of a child. How they speak, share, try again and treat other people matter just as much,
                  and those are learned in moments like these.
                </p>
              </div>
            </div>

            <figure className="mt-16 flex items-center gap-6 border-t border-line pt-8">
              <Logo size={84} className="hidden sm:block" />
              <div>
                <blockquote lang="ar" dir="rtl" className="font-arabic text-[2.6rem] leading-tight text-royal">
                  {school.motto.arabic}
                </blockquote>
                <figcaption className="mt-1 text-graphite">“{school.motto.english}”, the prayer on the Limra crest</figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
