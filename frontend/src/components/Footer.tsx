import { Link } from 'react-router-dom';
import { address, mapsUrl, phone, phoneLabel, whatsappLabel, whatsappUrl } from '../../seo/facts.js';
import { email, mailUrl } from '../../seo/site.js';
import { sections } from '../lib/sections';
import { trackEvent } from '../utils/analytics';

const link = 'inline-block py-1 text-white/90 underline-offset-4 transition-colors hover:text-gold hover:underline';

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="font-serif text-4xl font-medium">Calm Rest</p>
          <p className="mt-4 max-w-[24rem] text-white/90">A small guesthouse in Midigama, a 6-minute walk from the beach on Sri Lanka’s south coast.</p>
        </div>
        <address className="not-italic lg:col-span-4">
          <h2 className="mb-3 font-sans text-lg font-semibold">Contact</h2>
          <a href={whatsappUrl} className={link} onClick={() => trackEvent('whatsapp_click', { placement: 'footer' })}>WhatsApp {whatsappLabel}</a><br />
          <a href={'tel:' + phone} className={link}>Mobile {phoneLabel}</a><br />
          <a href={mailUrl} className={`${link} break-all`}>{email}</a><br />
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={link} onClick={() => trackEvent('view_map', { map_service: 'google_maps' })}>
            {address.street}, {address.town} {address.postcode}, {address.country}
          </a>
        </address>
        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="mb-3 font-sans text-lg font-semibold">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-6">
            {[...sections.map(({ id, name }) => [name, '/#' + id]), ['Write a review', '/write-review'], ['My account', '/profile']].map(([name, href]) => (
              <li key={href}><Link to={href} className={link}>{name}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="wrap border-t border-white/15 py-6 text-base text-white/85">© {new Date().getFullYear()} Calm Rest, Midigama, Sri Lanka</p>
    </footer>
  );
}
