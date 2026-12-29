import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { bookingUrl } from '../../seo/booking.js';
import { whatsappUrl } from '../../seo/facts.js';
import { hasAirConditioning, roomAmenities, roomSize } from '../../seo/rooms.js';
import BookButton from '../components/BookButton';
import RoomCardImage from '../components/RoomCardImage';
import { RoomsPlaceholder } from '../components/RoomCard';
import { useRooms } from '../hooks/useRooms';
import { useSectionTracking } from '../hooks/useSectionTracking';
import { trackEcommerceEvent, trackEvent } from '../utils/analytics';
import type { Room } from '../types';

export default function Rooms() {
  const { rooms, failed } = useRooms((data) => trackEcommerceEvent('view_item_list', data, { item_list_name: 'Main Rooms Page' }));
  const gridRef = useSectionTracking('Rooms Grid');

  return (
    <>
      <header className="wrap pb-12 pt-10 sm:pt-16">
        <h1 className="display">Rooms at Calm Rest Midigama</h1>
        <p className="lead mt-5 max-w-[38rem]">Look at the rooms here, then choose your dates and see prices on Booking.com.</p>
      </header>
      <section ref={gridRef} className="wrap pb-12">
        {rooms === null && <RoomsPlaceholder />}
        {rooms && !rooms.length && (
          <p role="status" className="lead border-t border-sand py-14">
            {failed ? 'We can’t show the rooms right now.' : 'No rooms are listed at the moment.'} <a href={bookingUrl} referrerPolicy="no-referrer" className="link">See them on Booking.com</a> or <a href={whatsappUrl} className="link">ask us on WhatsApp</a>.
          </p>
        )}
        {rooms?.map((room, index) => <RoomRow key={room._id} room={room} first={index === 0} />)}
      </section>
    </>
  );
}

function RoomRow({ room, first }: { room: Room; first: boolean }) {
  const href = `/rooms/${room._id}`;
  const facts = [room.bed, `Up to ${room.guests} guests`, roomSize(room.size), ...roomAmenities(room)].filter(Boolean);
  const track = () => trackEvent('cta_click', { button_name: 'Room Card Details', room_name: room.name });
  return (
    <article className="grid gap-8 border-t border-sand py-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center lg:gap-16 lg:py-16">
      <Link to={href} onClick={track} aria-label={'Photos and details of ' + room.name} className="photo tall group block">
        <div className="h-full transition-transform duration-700 ease-calm group-hover:scale-[1.03]"><RoomCardImage room={room} eager={first} sizes="(min-width: 768px) 430px, 100vw" /></div>
      </Link>
      <div>
        <h2 className="title">{room.name}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3">
          {facts.map((fact) => <li key={fact} className="flex items-start gap-2.5"><Check size={20} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />{fact}</li>)}
        </ul>
        {!hasAirConditioning(room) && <p className="mt-4 text-stone-650">This room does not have air conditioning.</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={href} className="btn-dark" onClick={track}>See this room</Link>
          <BookButton placement="rooms" className="btn-line" />
        </div>
      </div>
    </article>
  );
}
