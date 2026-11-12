import { useRef, useState, type FormEvent } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { useReveal } from '../animations/useReveal';
import { classOptions } from '../../data/content';
import { ADMISSIONS_ID, school } from '../../data/site';
import { validateEnquiry, type EnquiryErrors, type EnquiryInput } from '../../lib/enquiry';

const EMPTY: EnquiryInput = { parentName: '', phone: '', childClass: '', message: '' };

export function Admissions() {
  const root = useRef<HTMLElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [reviewed, setReviewed] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useReveal(root);

  const set = (key: keyof EnquiryInput, value: string) => setValues((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setReviewed(true);
  };

  const describe = (key: keyof EnquiryInput) => (errors[key] ? `${key}-error` : undefined);
  const error = (key: keyof EnquiryInput) =>
    errors[key] && (
      <p id={`${key}-error`} className="mt-1.5 text-[0.95rem] font-medium text-[#a32020]">
        {errors[key]}
      </p>
    );

  return (
    <section id={ADMISSIONS_ID} ref={root} aria-labelledby="admissions-title" className="relative bg-royal text-ivory">
      {/* The open book from the crest, marking the start of the next chapter. */}
      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-14 w-full md:h-24 lg:h-30">
        <path d="M0 0H1440V28C1080 28 840 44 720 112C600 44 360 28 0 28Z" fill="var(--color-ivory)" />
        <path
          d="M0 40C360 40 600 56 720 120C840 56 1080 40 1440 40"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="shell grid gap-14 pt-14 pb-(--section) lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="lg:col-span-7">
          <h2 id="admissions-title" data-reveal="lines" className="t-h2 max-w-[10em]">
            Your Child’s Next Chapter Starts Here.
          </h2>
          <p className="t-lede mt-8 max-w-[34ch]">Tell the school a little about your child, or call and ask for a visit.</p>

          <dl className="mt-12 space-y-6">
            <div className="flex gap-4">
              <dt>
                <MapPin aria-label="Address" className="mt-1 text-gold" size={24} />
              </dt>
              <dd>
                {school.address.street}, {school.address.city} {school.address.pin}
                <br />
                <a className="underline underline-offset-4" href={school.mapsUrl} target="_blank" rel="noreferrer">
                  Open in Google Maps
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt>
                <Phone aria-label="Phone" className="mt-1 text-gold" size={24} />
              </dt>
              <dd>
                <a className="font-display text-[1.6rem] leading-tight" href={school.phone.href}>
                  {school.phone.display}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-ivory p-6 text-charcoal md:p-9" aria-live="polite">
            {reviewed ? (
              <div>
                <h3 className="t-h3">Your enquiry has not been sent</h3>
                <p className="mt-4">
                  This form is a prototype and isn’t connected to the school yet. Nothing you typed has been saved or shared.
                </p>
                <p className="mt-4">
                  To enquire about {values.childClass === 'Not sure yet' ? 'a place' : values.childClass} today, call the school
                  directly.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={school.phone.href} className="btn btn-royal">
                    Call the school
                  </a>
                  <button
                    type="button"
                    className="btn border-[1.5px] border-charcoal"
                    onClick={() => setReviewed(false)}
                  >
                    Edit enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate className="space-y-5">
                <h3 className="t-h3">Admissions enquiry</h3>
                <div>
                  <label htmlFor="parentName" className="mb-1.5 block font-medium">
                    Your name
                  </label>
                  <input
                    id="parentName"
                    name="parentName"
                    className="field"
                    autoComplete="name"
                    value={values.parentName}
                    aria-invalid={Boolean(errors.parentName)}
                    aria-describedby={describe('parentName')}
                    onChange={(event) => set('parentName', event.target.value)}
                  />
                  {error('parentName')}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block font-medium">
                    Mobile number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    className="field"
                    autoComplete="tel"
                    value={values.phone}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={describe('phone')}
                    onChange={(event) => set('phone', event.target.value)}
                  />
                  {error('phone')}
                </div>
                <div>
                  <label htmlFor="childClass" className="mb-1.5 block font-medium">
                    Class you’re interested in
                  </label>
                  <select
                    id="childClass"
                    name="childClass"
                    className="field"
                    value={values.childClass}
                    aria-invalid={Boolean(errors.childClass)}
                    aria-describedby={describe('childClass')}
                    onChange={(event) => set('childClass', event.target.value)}
                  >
                    <option value="">Choose a class</option>
                    {classOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  {error('childClass')}
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block font-medium">
                    Anything you’d like to ask? (optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    className="field"
                    value={values.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={describe('message')}
                    onChange={(event) => set('message', event.target.value)}
                  />
                  {error('message')}
                </div>
                <button type="submit" className="btn btn-royal w-full">
                  Review my enquiry
                </button>
                <p className="text-[0.95rem] text-graphite">Prototype form. It doesn’t send anything to the school yet.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
