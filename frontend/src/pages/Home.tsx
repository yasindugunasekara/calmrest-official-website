import { Link } from 'react-router-dom';
import { CarFront, Footprints, Snowflake, Wifi } from 'lucide-react';
import { bookingUrl } from '../../seo/booking.js';
import { address, mapsUrl, phone, phoneLabel, whatsappUrl } from '../../seo/facts.js';
import { email } from '../../seo/site.js';
import BookButton from '../components/BookButton';
import ContactForm from '../components/ContactForm';
import Faq from '../components/Faq';
import GuestScores from '../components/GuestScores';
import HousePhotos from '../components/HousePhotos';
import Included from '../components/Included';
import MapFrame from '../components/MapFrame';
import NearbyPlaces from '../components/NearbyPlaces';
import Practical from '../components/Practical';
import Reveal from '../components/Reveal';
import RoomCard, { RoomsPlaceholder } from '../components/RoomCard';
import { useBrowserLayoutEffect } from '../hooks/useBrowserLayoutEffect';
import { useRooms } from '../hooks/useRooms';
import { useSectionTracking } from '../hooks/useSectionTracking';
import { trackEvent } from '../utils/analytics';

const highlights = [
  { Icon: Wifi, text: 'Free, unlimited fast Wi-Fi' },
  { Icon: Footprints, text: '6-minute walk to the beach' },
  { Icon: Snowflake, text: 'Air-conditioned room' },
  { Icon: CarFront, text: 'Free parking at the house' },
];

/** Everything a guest needs on one page. Section ids match the tabs in lib/sections.ts. */
export default function Home() {
  const { rooms, failed } = useRooms();
  const heroRef = useSectionTracking('Hero');
  const roomsRef = useSectionTracking('Featured Rooms');
  const houseRef = useSectionTracking('House Photos');
  const locationRef = useSectionTracking('Location Teaser');
  const reviewsRef = useSectionTracking('Testimonials Teaser');
  const infoRef = useSectionTracking('Services');
  const contactRef = useSectionTracking('Contact');
  const whatsapp = (placement: string) => () => trackEvent('whatsapp_click', { placement });

  // React replaces the HTML sent by the server, so carry on its opening animation instead of playing it twice.
  useBrowserLayoutEffect(() => {
    if (!document.documentElement.classList.contains('prerendered')) return;
    const painted = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
    heroRef.current?.getAnimations({ subtree: true }).forEach((animation) => {
      if (animation.timeline !== document.timeline) return; // Follows the scroll, not the clock.
      if (painted === undefined) animation.finish();
      else animation.currentTime = performance.now() - painted;
    });
  }, [heroRef]);

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden bg-navy text-white lg:flex lg:min-h-[min(50rem,calc(100svh-73px))] lg:items-end">
        <picture className="block h-[clamp(13rem,100svh-29.5rem,50svh)] overflow-hidden sm:h-[46svh] lg:absolute lg:inset-0 lg:h-full">
          <source media="(max-width: 639px)" type="image/webp" srcSet="/photos/house-480.webp 480w, /photos/house-800.webp 800w, /photos/house-1100.webp 1100w" sizes="100vw" />
          <img src="/photos/house-wide-1280.webp" srcSet="/photos/house-wide-1280.webp 1280w, /photos/house-wide-2000.webp 2000w" sizes="100vw" width={2000} height={1157}
            alt="The Calm Rest house among coconut palms in Midigama" className="hero-photo h-full w-full object-cover" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-navy/95 via-navy/60 via-40% to-transparent to-70% lg:block" />
        <div className="hero-words wrap relative py-8 sm:py-12 lg:pb-16">
          <h1 className="display max-w-[15ch]">Calm Rest, a quiet guesthouse in Midigama</h1>
          <p className="mt-4 max-w-[28rem] text-xl text-white">Simple rooms among the palms on Sri Lanka’s south coast, a short walk from the sea.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookButton placement="home_hero" />
            <Link to="/#rooms" className="btn border border-white/70 hover:bg-white hover:text-navy">See the rooms</Link>
          </div>
        </div>
      </section>

      <ul className="wrap grid gap-x-8 gap-y-5 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ Icon, text }) => <li key={text} className="flex items-center gap-3 font-semibold"><Icon size={24} strokeWidth={1.75} className="shrink-0 text-gold-deep" aria-hidden="true" />{text}</li>)}
      </ul>

      <section id="rooms" ref={roomsRef} className="wrap pb-20 pt-14 sm:pb-28 sm:pt-20">
        <h2 className="title mb-10">Rooms</h2>
        {rooms === null ? <RoomsPlaceholder /> : failed || !rooms.length ? (
          <p role="status" className="lead">We can’t show the rooms right now. You can still <a href={bookingUrl} referrerPolicy="no-referrer" className="link">see them on Booking.com</a>.</p>
        ) : <div className="grid gap-x-12 gap-y-14 lg:grid-cols-2">{rooms.map((room) => <Reveal key={room._id} photos><RoomCard room={room} /></Reveal>)}</div>}
      </section>

      <section id="house" ref={houseRef} className="section bg-cream">
        <Reveal className="wrap mb-10"><h2 className="title">The house</h2></Reveal>
        <HousePhotos />
        <Reveal className="wrap mt-14">
          <h3 className="mb-7 font-serif text-3xl font-medium">What is included in your stay</h3>
          <Included short />
        </Reveal>
      </section>

      <section id="location" ref={locationRef} className="section wrap">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="title">Where we are</h2>
            <p className="lead mt-5">{address.street}, {address.town} {address.postcode}, {address.country}</p>
            <p className="mt-4 text-stone-650">Midigama railway station is about 1 km away. We can also arrange an airport shuttle for a fee.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-dark" onClick={() => trackEvent('view_map', { map_service: 'google_maps' })}>Open in Google Maps</a>
              <a href={whatsappUrl} className="btn-line" onClick={whatsapp('home_location')}>Ask for directions</a>
            </div>
          </div>
          <MapFrame className="h-[22rem] overflow-hidden rounded-md lg:col-span-7 lg:h-[26rem]" />
        </Reveal>
        <Reveal className="mt-16">
          <h3 className="mb-6 font-serif text-3xl font-medium">Near the house</h3>
          <NearbyPlaces names={['Midigama Beach', 'Ram’s surf point', 'Weligama Beach', 'Ahangama', 'Mirissa Beach', 'Galle Fort']} />
        </Reveal>
      </section>

      <section id="reviews" ref={reviewsRef} className="section bg-cream"><div className="wrap"><GuestScores placement="home_reviews" short /></div></section>

      <section id="faq" ref={infoRef} className="section wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6"><h2 className="title mb-8">Questions guests ask</h2><Faq /></Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8"><h2 className="title mb-6">Good to know</h2><Practical /></Reveal>
      </section>

      <section id="contact" ref={contactRef} className="section bg-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <h2 className="title">Contact us</h2>
            <p className="lead mt-5 max-w-[28rem]">WhatsApp is the quickest way to reach us. Ask about rooms, arrival times or transport.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappUrl} className="btn-gold" onClick={whatsapp('home_contact')}>Message us on WhatsApp</a>
              <a href={'tel:' + phone} className="btn-line">Call {phoneLabel}</a>
            </div>
            <a href={'mailto:' + email} className="link mt-6 inline-block [overflow-wrap:anywhere] max-[359px]:text-base">{email}</a>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7"><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
