import { bookingUrl } from '../../seo/booking.js';
import { trackEvent } from '../utils/analytics';

/** The only way to book: guests choose dates and see prices on the hotel's Booking.com page. */
export default function BookButton({ placement, className = 'btn-gold', children = 'Book on Booking.com' }: {
  placement: string; className?: string; children?: string;
}) {
  return (
    <a href={bookingUrl} referrerPolicy="no-referrer" className={className}
      onClick={() => trackEvent('booking_partner_click', { partner: 'booking.com', placement })}>{children}</a>
  );
}
