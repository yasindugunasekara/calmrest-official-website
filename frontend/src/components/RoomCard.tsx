import { Link } from 'react-router-dom';
import { hasAirConditioning, roomSize } from '../../seo/rooms.js';
import { trackEvent } from '../utils/analytics';
import type { Room } from '../types';
import BookButton from './BookButton';
import RoomCardImage from './RoomCardImage';

export default function RoomCard({ room }: { room: Room }) {
  const specs = [room.bed, room.guests && `${room.guests} guests`, roomSize(room.size), hasAirConditioning(room) ? 'Air conditioning' : 'No air conditioning'].filter(Boolean);
  const href = `/rooms/${room._id}`;
  const track = () => trackEvent('cta_click', { button_name: 'Room Card Details', room_name: room.name });
  return (
    <article>
      <Link to={href} onClick={track} aria-label={'Photos and details of ' + room.name} className="photo group block aspect-[4/3]">
        <div className="h-full transition-transform duration-700 ease-calm group-hover:scale-[1.03]"><RoomCardImage room={room} /></div>
      </Link>
      <h3 className="mt-5 font-serif text-[1.9rem] font-medium leading-tight">{room.name}</h3>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-stone-650">{specs.map((spec) => <li key={String(spec)}>{spec}</li>)}</ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to={href} onClick={track} className="btn-dark">See this room</Link>
        <BookButton placement="room_card" className="btn-line" />
      </div>
    </article>
  );
}

export function RoomsPlaceholder() {
  return (
    <div role="status" className="grid gap-10 md:grid-cols-2">
      <span className="sr-only">Loading rooms</span>
      {[0, 1].map((item) => <div key={item} className="aspect-[4/3] animate-pulse rounded-md bg-sand/60" />)}
    </div>
  );
}
