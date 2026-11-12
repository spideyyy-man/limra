import { ADMISSIONS_ID, navLinks, school } from '../../data/site';
import { InstagramIcon, YouTubeIcon } from '../ui/Icons';
import { Logo } from '../ui/Logo';

export function Footer() {
  const { address } = school;
  return (
    <footer className="overflow-hidden bg-charcoal text-ivory">
      <div className="shell grid gap-12 pt-20 pb-12 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo size={104} />
          <p className="t-h3 mt-6">{school.name}</p>
          <a href={`#${ADMISSIONS_ID}`} className="btn btn-gold mt-8">
            Admissions enquiry
          </a>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-body font-semibold">Visit or call</h2>
          <address className="mt-3 not-italic">
            {address.street}
            <br />
            {address.city} {address.pin}
            <br />
            {address.state}
          </address>
          <p className="mt-3">
            <a className="underline underline-offset-4" href={school.phone.href}>
              {school.phone.display}
            </a>
          </p>
          <p className="mt-1">
            <a className="underline underline-offset-4" href={school.mapsUrl} target="_blank" rel="noreferrer">
              Open in Google Maps
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="font-body font-semibold">Explore</h2>
          <ul className="mt-3 space-y-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="hover:underline" href={`#${link.id}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className="font-body font-semibold">Follow</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a className="inline-flex items-center gap-2 hover:underline" href={school.youtubeUrl} target="_blank" rel="noreferrer">
                <YouTubeIcon /> YouTube
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2 hover:underline" href={school.instagramUrl} target="_blank" rel="noreferrer">
                <InstagramIcon /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell border-t border-ivory/20 py-6 text-sm text-ivory/75">
        <p>
          Website prototype prepared for review by the school’s management. Photographs and films belong to Limra School and
          are shown from its official YouTube channel.
        </p>
      </div>

      <p aria-hidden className="font-display -mb-[0.22em] text-center text-[27.5vw] leading-[0.85] text-ivory/[0.07] select-none">
        Limra
      </p>
    </footer>
  );
}
