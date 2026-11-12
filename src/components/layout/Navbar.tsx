import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ADMISSIONS_ID, navLinks, school } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Logo } from '../ui/Logo';

const OBSERVED = [...navLinks.map((link) => link.id), ADMISSIONS_ID];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(OBSERVED);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const light = open || !solid;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        data-nav-bar
        className={`transition-colors duration-300 ${
          solid && !open ? 'border-b border-line bg-ivory text-charcoal' : 'text-ivory'
        }`}
      >
        <div className="shell relative z-10 flex items-center justify-between py-3">
          <a href="#top" className="flex items-center gap-3" aria-label={`${school.name}, back to top`}>
            <Logo size={52} />
            <span className="font-display text-[1.65rem] leading-none">Limra</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`border-b-2 py-1 font-medium transition-colors ${
                  active === link.id ? 'border-gold' : 'border-transparent hover:border-current'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={`#${ADMISSIONS_ID}`}
              aria-current={active === ADMISSIONS_ID ? 'true' : undefined}
              className={`btn min-h-11 py-2 ${light ? 'btn-gold' : 'btn-royal'}`}
            >
              Admissions
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden size={24} /> : <Menu aria-hidden size={24} />}
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className="fixed inset-0 flex flex-col justify-end bg-royal-deep pb-10 text-ivory transition-[clip-path] duration-500 ease-gentle lg:hidden"
        style={{ clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)' }}
      >
        <nav aria-label="Mobile" className="shell flex flex-col gap-3">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="t-h3 py-1" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={`#${ADMISSIONS_ID}`} className="btn btn-gold mt-6" onClick={() => setOpen(false)}>
            Admissions enquiry
          </a>
          <a href={school.phone.href} className="btn btn-outline">
            Call {school.phone.display}
          </a>
        </nav>
      </div>
    </header>
  );
}
