import { bookingUrl } from '../../seo/booking.js';
import { bookingScore } from '../../seo/facts.js';
import { trackEvent } from '../utils/analytics';
import Reveal from './Reveal';

/** Scores published on Booking.com. The numbers live in seo/facts.js. */
export default function GuestScores({ placement, short = false }: { placement: string; short?: boolean }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
      <Reveal className="lg:col-span-5">
        <h2 className="title">Guests give us {bookingScore.overall} out of 10</h2>
        <p className="lead mt-5 max-w-[30rem]">
          That is the average of {bookingScore.reviews} guest reviews on Booking.com. Staff, location and value score highest after the Wi-Fi.
        </p>
        <a href={bookingUrl} referrerPolicy="no-referrer" className="link mt-7 inline-block"
          onClick={() => trackEvent('booking_partner_click', { partner: 'booking.com', placement })}>
          Read the reviews on Booking.com
        </a>
        <p className="mt-4 text-base text-stone-650">Scores checked in {bookingScore.checked}.</p>
      </Reveal>
      <Reveal className="lg:col-span-6 lg:col-start-7"><dl>
        {(short ? bookingScore.parts.slice(0, 4) : bookingScore.parts).map(([name, score], index) => (
          <div key={name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-sand py-3.5">
            <dt>{name}</dt>
            <dd className="text-xl font-semibold tabular-nums">{Number(score).toFixed(1)}</dd>
            <div aria-hidden="true" className="col-span-2 mt-2 h-[3px] bg-sand"><div className="score-bar h-full bg-gold" style={{ width: `${Number(score) * 10}%`, '--i': index } as React.CSSProperties} /></div>
          </div>
        ))}
      </dl></Reveal>
    </div>
  );
}
