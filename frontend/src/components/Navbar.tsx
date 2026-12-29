import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { bookingUrl } from '../../seo/booking.js';
import { phone, phoneLabel, whatsappUrl } from '../../seo/facts.js';
import { useActiveSection } from '../hooks/useActiveSection';
import { tabs } from '../lib/sections';
import { trackEvent } from '../utils/analytics';

export default function Navbar() {
  const { pathname } = useLocation();
  const active = useActiveSection();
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
          <img src="/assets/logo-96.webp" alt="" width="40" height="40" className="h-10 w-10 rounded-full max-[359px]:hidden" />
          <span className="font-serif text-2xl font-medium">Calm Rest</span>
        </Link>
        <Tabs active={active} onFollow={track} />
        <div className="flex items-center gap-2 lg:hidden">
          <BookLink name="Navbar Book Now Mobile" className="min-h-11 px-3.5 py-2 sm:px-4" />
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2 grid h-11 w-11 place-items-center" onClick={() => setOpenOn(open ? null : pathname)}>
            <span aria-hidden="true" className="menu-icon" data-open={open}><span /><span /><span /></span>
          </button>
        </div>
        <BookLink name="Navbar Book Now" className="hidden lg:inline-flex" />
      </nav>
      <div id="mobile-menu" data-open={open} className="mobile-menu fixed inset-x-0 bottom-0 top-[73px] overflow-y-auto bg-white lg:hidden">
        <div className="wrap flex min-h-full flex-col justify-between gap-8 pb-8 pt-4">
          <ul>
            {tabs.map(({ id, name, href }, index) => (
              <li key={id} className="menu-item border-b border-sand" style={{ '--i': index } as React.CSSProperties}>
                <Link to={href} aria-current={active === id ? 'true' : undefined} className={`flex items-center justify-between py-3.5 text-xl font-medium leading-tight ${active === id ? 'text-gold-deep' : ''}`}
                  onClick={() => { track(name, href); setOpenOn(null); }}>{name}{active === id && <span aria-hidden="true" className="h-0.5 w-8 bg-gold" />}</Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-3">
            <a href={whatsappUrl} className="btn-line" onClick={() => trackEvent('whatsapp_click', { placement: 'menu' })}>WhatsApp</a>
            <a href={'tel:' + phone} aria-label={'Call ' + phoneLabel} className="btn-line">Call us</a>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Section tabs. The gold line slides to the part of the page being read. */
function Tabs({ active, onFollow }: { active?: string; onFollow: (name: string, href: string) => void }) {
  const row = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const place = () => {
      const tab = row.current?.querySelector<HTMLElement>('[aria-current]');
      if (!line.current) return;
      line.current.style.opacity = tab ? '1' : '0';
      if (!tab) return;
      // Appear in place the first time; slide after that.
      const first = !line.current.style.transform;
      if (first) line.current.style.transition = 'none';
      line.current.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth})`;
      if (first) { void line.current.offsetWidth; line.current.style.transition = ''; }
    };
    place();
    const observer = new ResizeObserver(place);
    if (row.current) observer.observe(row.current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div ref={row} className="relative hidden items-center gap-5 lg:flex xl:gap-7">
      {tabs.map(({ id, name, href }) => (
        <Link key={id} to={href} aria-current={active === id ? 'true' : undefined} onClick={() => onFollow(name, href)}
          className={`tab relative py-1.5 text-base transition-colors ${active === id ? 'text-navy' : 'text-stone-650 hover:text-navy'}`}>{name}</Link>
      ))}
      <span ref={line} aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-px origin-left bg-gold opacity-0 transition duration-500 ease-calm" />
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
