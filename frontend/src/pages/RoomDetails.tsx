import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { bookingUrl } from '../../seo/booking.js';
import { whatsappUrl } from '../../seo/facts.js';
import { hasAirConditioning, roomAmenities, roomSize, roomSummary } from '../../seo/rooms.js';
import { updateHead } from '../../seo/site.js';
import BookButton from '../components/BookButton';
import Practical from '../components/Practical';
import RoomCard from '../components/RoomCard';
import RoomGallery from '../components/RoomGallery';
import { useRooms } from '../hooks/useRooms';
import { API_BASE_URL, ApiError, apiFetch } from '../lib/api';
import { roomSnapshot } from '../lib/roomSnapshot';
import { trackEcommerceEvent, trackEvent } from '../utils/analytics';
import type { Room } from '../types';

function RoomContent({ id }: { id: string }) {
  const [room, setRoom] = useState<Room | null>(() => roomSnapshot()?.find((known) => known._id === id) ?? null);
  const [problem, setProblem] = useState<'missing' | 'offline' | null>(null);
  const { rooms } = useRooms();

  useEffect(() => {
    let current = true;
    apiFetch(`${API_BASE_URL}/rooms/${id}`)
      .then((response) => response.json())
      .then((data: Room) => {
        if (!current) return;
        updateHead('/rooms/' + data._id, data);
        setRoom(data);
        trackEcommerceEvent('view_item', [data], { currency: 'USD', value: data.price });
      })
      .catch((error) => { if (current) setProblem(error instanceof ApiError && (error.status === 404 || error.status === 400) ? 'missing' : 'offline'); });
    return () => { current = false; };
  }, [id]);

  if (problem === 'missing' || (problem && !room)) {
    return (
      <div className="wrap max-w-[44rem] py-24" role="status">
        <h1 className="title">{problem === 'missing' ? 'We can’t find that room' : 'This room can’t load right now'}</h1>
        <p className="lead mt-4">{problem === 'missing' ? 'It may have been renamed or removed.' : 'Check your connection and try again, or see the room on Booking.com.'}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link to="/#rooms" className="btn-dark">See all rooms</Link><a href={bookingUrl} referrerPolicy="no-referrer" className="btn-line">Open Booking.com</a></div>
      </div>
    );
  }
  if (!room) {
    return <div role="status" className="wrap grid gap-10 py-12 lg:grid-cols-2"><span className="sr-only">Loading room</span><div className="tall animate-pulse rounded-md bg-sand/60" /><div className="h-64 animate-pulse rounded-md bg-sand/40" /></div>;
  }

  const images = [...new Set([...(room.images ?? []), room.image])].filter((image) => image && !/placehold/i.test(image));
  const specs = [['Bed', room.bed], ['Guests', room.guests && `Up to ${room.guests}`], ['Size', roomSize(room.size)], ['Air conditioning', hasAirConditioning(room) ? 'Yes' : 'No']].filter(([, value]) => value);
  const others = (rooms ?? []).filter((other) => other._id !== room._id).slice(0, 2);
  const whatsapp = (placement: string) => () => trackEvent('whatsapp_click', { placement });

  return (
    <div className="pb-20 lg:pb-0">
      <div className="wrap pt-6"><Link to="/#rooms" className="inline-flex min-h-11 items-center gap-2 text-stone-650 hover:text-navy"><ArrowLeft size={18} aria-hidden="true" />All rooms</Link></div>
      <div className="wrap grid gap-10 pb-20 pt-3 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-6"><RoomGallery name={room.name} images={images} /></div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h1 className="display">{room.name}</h1>
          <p className="lead mt-5 whitespace-pre-line">{roomSummary(room)}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6">
            {specs.map(([name, value]) => <div key={name} className="border-t border-sand py-3.5"><dt className="text-stone-650">{name}</dt><dd className="text-lg font-semibold">{value}</dd></div>)}
          </dl>
          <h2 className="mt-6 text-2xl">In this room</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">{roomAmenities(room).map((name) => <li key={name} className="flex items-start gap-3"><Check size={20} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />{name}</li>)}</ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <BookButton placement="room_details" />
            <a href={whatsappUrl} className="btn-line" onClick={whatsapp('room_details')}>Ask on WhatsApp</a>
          </div>
          <p className="mt-4 text-stone-650">Choose your dates and see the price on Booking.com.</p>
        </div>
      </div>
      <section className="section bg-cream">
        <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6"><h2 className="title mb-6">Good to know</h2><Practical /></div>
          {others.length > 0 && <div className="lg:col-span-5 lg:col-start-8"><h2 className="title mb-8">{others.length > 1 ? 'Other rooms' : 'The other room'}</h2><div className="grid gap-12">{others.map((other) => <RoomCard key={other._id} room={other} />)}</div></div>}
        </div>
      </section>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-navy/10 bg-white px-5 py-3 pb-[max(.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <a href={whatsappUrl} className="link py-2" onClick={whatsapp('room_bar')}>WhatsApp</a>
        <BookButton placement="room_bar" className="btn-dark" />
      </div>
    </div>
  );
}

export default function RoomDetails() {
  const { id = '' } = useParams<{ id: string }>();
  return <RoomContent key={id} id={id} />;
}
