import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { bookingUrl } from '../../seo/booking.js';
import { phone, phoneLabel, whatsappUrl } from '../../seo/facts.js';
import { trackEvent } from '../utils/analytics';

const links = [
  ['Rooms', '/rooms'], ['The house', '/about'],
  ['Location', '/location'], ['Reviews', '/testimonials'], ['Contact', '/contact'],
];

export default function Navbar() {
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so following a link closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpenOn(null); };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => setOpenOn(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', close);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', close);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [open]);

  const track = (name: string, href: string) => trackEvent('nav_click', { link_name: name, target_url: href });

  return (
    <div className="sticky top-0 z-40 border-b border-navy/10 bg-white">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <nav aria-label="Main" className="wrap flex h-[72px] items-center justify-between gap-3 whitespace-nowrap sm:gap-6">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Calm Rest, home">
          <img src="/assets/logo-96.webp" alt="" width="40" height="40" className="h-10 w-10 rounded-full" />
          <span className="font-serif text-2xl font-medium">Calm Rest</span>
        </Link>
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map(([name, href]) => (
            <NavLink key={href} to={href} onClick={() => track(name, href)}
              className={({ isActive }) => `border-b py-1 text-base transition-colors ${isActive ? 'border-gold text-navy' : 'border-transparent text-stone-650 hover:text-navy'}`}>
              {name}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <BookLink name="Navbar Book Now Mobile" className="min-h-11 px-3.5 py-2 sm:px-4" />
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2 grid h-11 w-11 place-items-center" onClick={() => setOpenOn(open ? null : pathname)}>
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
        <BookLink name="Navbar Book Now" className="hidden lg:inline-flex" />
      </nav>
      {open && (
        <div id="mobile-menu" className="page-in fixed inset-x-0 bottom-0 top-[73px] overflow-y-auto bg-white lg:hidden">
          <div className="wrap flex min-h-full flex-col justify-between gap-8 pb-8 pt-4">
            <ul>
              {[['Home', '/'], ...links].map(([name, href]) => (
                <li key={href} className="border-b border-sand">
                  <Link to={href} className={`block py-3.5 text-xl font-medium leading-tight ${pathname === href ? 'text-gold-deep' : ''}`}
                    onClick={() => { track(name, href); setOpenOn(null); }}>{name}</Link>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-3">
              <a href={whatsappUrl} className="btn-line" onClick={() => trackEvent('whatsapp_click', { placement: 'menu' })}>WhatsApp</a>
              <a href={'tel:' + phone} aria-label={'Call ' + phoneLabel} className="btn-line">Call us</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BookLink({ name, className }: { name: string; className: string }) {
  return (
    <a href={bookingUrl} referrerPolicy="no-referrer" className={`btn-gold ${className}`}
      onClick={() => trackEvent('cta_click', { button_name: name, target_url: bookingUrl })}>
      <span className="lg:hidden">Book now</span><span className="hidden lg:inline">Book on Booking.com</span>
    </a>
  );
}
