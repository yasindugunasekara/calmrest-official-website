import { BellRing, Bike, CarFront, Plane, Sparkles, Trees, Umbrella, Wifi } from 'lucide-react';
import BookButton from '../components/BookButton';
import PageIntro from '../components/PageIntro';
import Photo from '../components/Photo';
import Practical from '../components/Practical';
import { useSectionTracking } from '../hooks/useSectionTracking';

const included = [
  { Icon: Wifi, name: 'Unlimited fast Wi-Fi', text: 'Free for every guest, and scored 10 out of 10 on Booking.com.' },
  { Icon: CarFront, name: 'Free parking', text: 'Private parking at the house.' },
  { Icon: Trees, name: 'Garden', text: 'Shade, palms and a place to sit.' },
  { Icon: Umbrella, name: 'Terrace', text: 'Loungers and chairs under cover.' },
  { Icon: Sparkles, name: 'Daily housekeeping', text: 'Your room is kept clean during your stay.' },
  { Icon: BellRing, name: 'Room service', text: 'Ask us for what you need during your stay.' },
  { Icon: Bike, name: 'Bike hire', text: 'Rent a bike and explore the coast.' },
  { Icon: Plane, name: 'Airport shuttle', text: 'For a fee. Send your flight details for a price.' },
];
const photos = [['balcony', 'Balcony with a rocking chair and hanging plants'], ['bed-canopy', 'Wooden canopy bed with a mosquito net'], ['loungers', 'Green sun loungers on the covered terrace'], ['table', 'Table with a vase of white flowers'],
  ['house-night', 'Calm Rest lit up at night'], ['lane', 'The lane to Calm Rest with palms and flowers'], ['veranda', 'Veranda opening onto garden chairs'], ['sunset', 'Beach at sunset near Calm Rest']];

export default function About() {
  const storyRef = useSectionTracking('Our Story');
  return (
    <>
      <PageIntro title="The house at Calm Rest" photo="aerial" alt="Calm Rest from above, among coconut palms">
        <p>A small guesthouse in Midigama with balconies, a garden and a terrace. Come to surf, to work, or to do very little.</p>
      </PageIntro>
      <section ref={storyRef} className="wrap pb-20 sm:pb-28">
        <h2 className="title mb-8">Photos</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {photos.map(([name, alt]) => <div key={name} className="photo aspect-[3/4]"><Photo name={name} alt={alt} sizes="(min-width: 1024px) 285px, 50vw" /></div>)}
        </div>
      </section>
      <section className="section bg-cream">
        <div className="wrap">
          <h2 className="title mb-8">What you get</h2>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {included.map(({ Icon, name, text }) => (
              <li key={name} className="flex gap-4 border-t border-navy/15 py-5"><Icon size={26} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" /><div><h3 className="text-xl">{name}</h3><p className="mt-1 text-stone-650">{text}</p></div></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section wrap max-w-[52rem]">
        <h2 className="title mb-6">Times and house rules</h2>
        <Practical />
        <BookButton placement="house" className="btn-gold mt-10" />
      </section>
    </>
  );
}
