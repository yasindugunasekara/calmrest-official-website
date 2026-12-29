import { BellRing, Bike, CarFront, Plane, Sparkles, Trees, Umbrella, Wifi } from 'lucide-react';

const included = [
  { Icon: Wifi, name: 'Unlimited fast Wi-Fi', text: 'Free for every guest, and scored 10 out of 10 on Booking.com.' },
  { Icon: CarFront, name: 'Free parking', text: 'Private parking at the house.' },
  { Icon: Trees, name: 'Garden', text: 'Shade, palms and a place to sit.' },
  { Icon: Umbrella, name: 'Terrace', text: 'Loungers and chairs under cover.' },
  { Icon: Sparkles, name: 'Daily housekeeping', text: 'Your room is kept clean during your stay.' },
  { Icon: BellRing, name: 'Room service', text: 'Ask us for what you need during your stay.' },
  { Icon: Bike, name: 'Bike hire', text: 'Rent a bike and explore the coast.', extra: true },
  { Icon: Plane, name: 'Airport shuttle', text: 'For a fee. Send your flight details for a price.', extra: true },
];

/** What comes with a stay. The short form lists names only and marks what costs extra. */
export default function Included({ short = false }: { short?: boolean }) {
  if (short) {
    return (
      <ul className="grid grid-cols-2 gap-x-5 gap-y-5 lg:grid-cols-4">
        {included.map(({ Icon, name, extra }) => (
          <li key={name} className="flex items-start gap-3 leading-snug"><Icon size={24} strokeWidth={1.6} className="shrink-0 text-gold-deep" aria-hidden="true" /><span>{name}{extra && <span className="block text-base text-stone-650">Costs extra</span>}</span></li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="grid gap-x-12 sm:grid-cols-2">
      {included.map(({ Icon, name, text }) => (
        <li key={name} className="flex gap-4 border-t border-navy/15 py-5"><Icon size={26} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" /><div><h3 className="text-xl">{name}</h3><p className="mt-1 text-stone-650">{text}</p></div></li>
      ))}
    </ul>
  );
}
