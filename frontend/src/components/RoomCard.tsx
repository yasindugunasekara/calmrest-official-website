import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Images } from 'lucide-react';
import { hasAirConditioning, roomSize } from '../../seo/rooms.js';
import { imageUrl, roomPhotos } from '../lib/images';
import { trackEvent } from '../utils/analytics';
import type { Room } from '../types';
import BookButton from './BookButton';
import PhotoViewer from './PhotoViewer';

const layout = 'grid gap-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:items-start sm:gap-8';

export default function RoomCard({ room }: { room: Room }) {
  const specs = [room.bed, room.guests && `Up to ${room.guests} guests`, roomSize(room.size), hasAirConditioning(room) ? 'Air conditioning' : 'No air conditioning'].filter(Boolean);
  return (
    <article className={layout}>
      <RoomPhotos room={room} />
      <div>
        <h3 className="font-serif text-[1.9rem] font-medium leading-tight">{room.name}</h3>
        <ul className="mt-3 text-stone-650">{specs.map((spec) => <li key={String(spec)} className="py-0.5">{spec}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={`/rooms/${room._id}`} onClick={() => trackEvent('cta_click', { button_name: 'Room Card Details', room_name: room.name })} className="btn-dark">See this room</Link>
          <BookButton placement="room_card" className="btn-line" />
        </div>
      </div>
    </article>
  );
}

/**
 * Every photo of the room, right on the card: swipe through them, or press one to open it full size.
 * They are links to the room, so a press still works on a slow phone before the page code has arrived.
 */
function RoomPhotos({ room }: { room: Room }) {
  const [broken, setBroken] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const photos = roomPhotos(room).filter((source) => !broken.includes(source));
  const many = photos.length > 1;

  if (!photos.length) return <div className="photo tall mx-auto flex items-center justify-center px-4 text-center text-stone-650 sm:mx-0">Room photo unavailable</div>;
  return (
    <div className="photo tall relative mx-auto sm:mx-0">
      <div className="swipe hide-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        onScroll={(event) => { const { scrollLeft, clientWidth } = event.currentTarget; if (clientWidth) setIndex(Math.round(scrollLeft / clientWidth)); }}>
        {photos.map((source, position) => (
          <a key={source} href={`/rooms/${room._id}`} draggable={false} aria-label={`Open photo ${position + 1} of ${photos.length}, ${room.name}`} tabIndex={position === index ? 0 : -1}
            className="block h-full w-full shrink-0 cursor-zoom-in snap-center snap-always" onClick={(event) => { event.preventDefault(); setViewing(true); trackEvent('view_photos', { room_name: room.name }); }}>
            <img src={imageUrl(source, 960)} srcSet={[480, 800, 1200].map((width) => `${imageUrl(source, width)} ${width}w`).join(', ')} sizes="(min-width: 1024px) 250px, (min-width: 640px) 320px, 100vw"
              alt={`${room.name}, photo ${position + 1}`} loading="lazy" decoding="async" onError={() => setBroken((sources) => [...sources, source])} className="h-full w-full object-cover" />
          </a>
        ))}
      </div>
      {many && <>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex gap-1.5 bg-gradient-to-t from-navy/70 to-transparent px-4 pb-4 pt-12 sm:hidden">
          {photos.map((source, position) => <span key={source} className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${position === index ? 'bg-white' : 'bg-white/40'}`} />)}
        </div>
        <span className="pointer-events-none absolute bottom-3 right-3 hidden items-center gap-2 rounded bg-navy/80 px-3 py-1.5 text-base text-white sm:inline-flex"><Images size={18} aria-hidden="true" />{photos.length} photos</span>
      </>}
      {viewing && <PhotoViewer label={'Photos of ' + room.name} start={index} onClose={() => setViewing(false)} photos={photos.map((source, position) => ({ src: imageUrl(source, 1200), alt: `${room.name}, photo ${position + 1}` }))} />}
    </div>
  );
}

/** Same shape as the real cards, so nothing jumps when the rooms arrive. */
export function RoomsPlaceholder() {
  return (
    <div role="status" className="grid gap-x-12 gap-y-14 lg:grid-cols-2">
      <span className="sr-only">Loading rooms</span>
      {[0, 1].map((item) => <div key={item} className={layout}><div className="tall animate-pulse rounded-md bg-sand/60" /><div className="h-72 animate-pulse rounded-md bg-sand/40" /></div>)}
    </div>
  );
}
