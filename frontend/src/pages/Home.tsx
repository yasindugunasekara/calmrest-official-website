import { Link } from 'react-router-dom';
import { CarFront, Footprints, Snowflake, Wifi } from 'lucide-react';
import { bookingUrl } from '../../seo/booking.js';
import { whatsappUrl } from '../../seo/facts.js';
import BookButton from '../components/BookButton';
import Faq from '../components/Faq';
import GuestScores from '../components/GuestScores';
import NearbyPlaces from '../components/NearbyPlaces';
import Photo from '../components/Photo';
import Practical from '../components/Practical';
import RoomCard, { RoomsPlaceholder } from '../components/RoomCard';
import { useRooms } from '../hooks/useRooms';
import { useSectionTracking } from '../hooks/useSectionTracking';
import { trackEvent } from '../utils/analytics';

const highlights = [
  { Icon: Wifi, text: 'Free, unlimited fast Wi-Fi' },
  { Icon: Footprints, text: '6-minute walk to the beach' },
  { Icon: Snowflake, text: 'Air-conditioned room' },
  { Icon: CarFront, text: 'Free parking at the house' },
];

export default function Home() {
  const { rooms, failed } = useRooms();
  const heroRef = useSectionTracking('Hero');
  const featuredRef = useSectionTracking('Featured Rooms');
  const reviewsRef = useSectionTracking('Testimonials Teaser');
  const infoRef = useSectionTracking('Services');
  const locationRef = useSectionTracking('Location Teaser');

  return (
    <>
      <section ref={heroRef} className="relative bg-navy text-white lg:flex lg:min-h-[min(50rem,calc(100svh-73px))] lg:items-end">
        <picture>
          <source media="(max-width: 639px)" type="image/webp" srcSet="/photos/house-480.webp 480w, /photos/house-800.webp 800w, /photos/house-1100.webp 1100w" sizes="100vw" />
          <img src="/photos/house-wide-1280.webp" srcSet="/photos/house-wide-1280.webp 1280w, /photos/house-wide-2000.webp 2000w" sizes="100vw" width={2000} height={1157}
            alt="The Calm Rest house among coconut palms in Midigama" className="h-[46svh] min-h-[17rem] w-full object-cover lg:absolute lg:inset-0 lg:h-full" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-navy/95 via-navy/60 via-40% to-transparent to-70% lg:block" />
        <div className="wrap relative py-8 sm:py-12 lg:pb-16">
          <h1 className="display max-w-[15ch]">Calm Rest, a quiet guesthouse in Midigama</h1>
          <p className="mt-4 max-w-[28rem] text-xl text-white">Simple rooms among the palms on Sri Lanka’s south coast, a short walk from the sea.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookButton placement="home_hero" />
            <Link to="/rooms" className="btn border border-white/70 hover:bg-white hover:text-navy">See the rooms</Link>
          </div>
        </div>
      </section>

      <ul className="wrap grid gap-x-8 gap-y-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ Icon, text }) => <li key={text} className="flex items-center gap-3 font-semibold"><Icon size={24} strokeWidth={1.75} className="shrink-0 text-gold-deep" aria-hidden="true" />{text}</li>)}
      </ul>

      <section ref={featuredRef} className="wrap pb-20 pt-8 sm:pb-28">
        <h2 className="title mb-10">Rooms</h2>
        {rooms === null ? <RoomsPlaceholder /> : failed || !rooms.length ? (
          <p role="status" className="lead">We can’t show the rooms right now. You can still <a href={bookingUrl} referrerPolicy="no-referrer" className="link">see them on Booking.com</a>.</p>
        ) : <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">{rooms.slice(0, 4).map((room) => <RoomCard key={room._id} room={room} />)}</div>}
      </section>

      <section ref={locationRef} className="section bg-cream">
        <div className="wrap">
          <h2 className="title mb-10">Near the house</h2>
          <NearbyPlaces names={['Midigama Beach', 'Lazy Left surf break', 'Weligama Beach', 'Ahangama', 'Mirissa Beach', 'Galle Fort']} />
          <Link to="/location" className="btn-line mt-8">See the map and more places</Link>
        </div>
      </section>

      <section className="section wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><h2 className="title">The house</h2><Link to="/about" className="link">See more photos</Link></div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {[['balcony', 'Balcony with a rocking chair and palm trees'], ['house-night', 'Calm Rest lit up at night'], ['bed-canopy', 'Canopy bed with a mosquito net'], ['loungers', 'Sun loungers on the covered terrace']].map(([name, alt]) => (
            <div key={name} className="photo aspect-[3/4]"><Photo name={name} alt={alt} sizes="(min-width: 1024px) 285px, 50vw" /></div>
          ))}
        </div>
      </section>

      <section ref={reviewsRef} className="section bg-cream"><div className="wrap"><GuestScores placement="home_reviews" short /></div></section>

      <section ref={infoRef} className="section wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="title mb-6">Good to know</h2>
          <Practical />
          <p className="mt-8"><a href={whatsappUrl} className="link" onClick={() => trackEvent('whatsapp_click', { placement: 'home_info' })}>Ask us anything on WhatsApp</a></p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7"><h2 className="title mb-8">Questions guests ask</h2><Faq /></div>
      </section>
    </>
  );
}
