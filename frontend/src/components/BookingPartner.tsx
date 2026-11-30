import { ExternalLink } from 'lucide-react';
import { bookingUrl } from '../../seo/booking.js';
import { trackEvent } from '../utils/analytics';

export default function BookingPartner({ placement, href = bookingUrl }: {
  placement: 'home' | 'rooms';
  href?: string;
}) {
  return (
    <section className="mx-auto my-8 max-w-5xl px-4">
      <div className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-cream p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy">Book through Booking.com</h2>
          <p className="mt-2 text-sm text-gray-700">
            Check rates, availability and booking policies for The Calm Rest on Booking.com.
          </p>
        </div>
        <a
          href={href}
          referrerPolicy="no-referrer"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 font-semibold text-white hover:bg-navy/90 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-navy"
          onClick={() => trackEvent('booking_partner_click', { partner: 'booking.com', placement })}
        >
          Book on Booking.com <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
