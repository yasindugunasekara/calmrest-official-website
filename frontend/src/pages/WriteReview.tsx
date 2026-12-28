import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { countries } from '../data/countries';
import { useRooms } from '../hooks/useRooms';
import { API_BASE_URL, apiFetch } from '../lib/api';
import { trackEvent } from '../utils/analytics';

const empty = { name: '', country: '', reviewTitle: '', review: '', roomType: '', nights: '' };

export default function WriteReview() {
  const { rooms } = useRooms();
  const [form, setForm] = useState(empty);
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const field = (name: keyof typeof empty) => ({
    id: name, name, value: form[name], className: 'field', required: true,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [name]: event.target.value }),
  });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('sending');
    setError('');
    const { nights, ...review } = form;
    try {
      await apiFetch(`${API_BASE_URL}/testimonials`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...review, rating, stayDuration: `${nights} ${nights === '1' ? 'night' : 'nights'}` }),
      });
      trackEvent('submit_review', { room_type: form.roomType, rating });
      setForm(empty);
      setStatus('sent');
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'Your review was not sent. Please try again.');
      setStatus('idle');
    }
  }

  return (
    <div className="wrap max-w-[52rem] py-8 sm:py-12">
      <Link to="/testimonials" className="inline-flex min-h-11 items-center gap-2 text-stone-650 hover:text-navy"><ArrowLeft size={18} aria-hidden="true" />All reviews</Link>
      {status === 'sent' ? (
        <div role="status" className="page-in py-16"><h1 className="display">Thank you</h1><p className="lead mt-5">Your review will appear on the website once we have checked it.</p><Link to="/" className="btn-dark mt-8">Go to the home page</Link></div>
      ) : (
        <>
          <h1 className="display mt-4">How was your stay?</h1>
          <form onSubmit={submit} className="mt-10 grid gap-6 sm:grid-cols-2">
            <fieldset className="sm:col-span-2">
              <legend className="label">Your rating</legend>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <label key={star} className="cursor-pointer rounded p-1.5 focus-within:outline focus-within:outline-2 focus-within:outline-gold-deep">
                    <input type="radio" name="rating" value={star} checked={rating === star} onChange={() => setRating(star)} className="sr-only" />
                    <Star size={34} strokeWidth={1.4} aria-hidden="true" className={`transition-colors ${star <= rating ? 'fill-gold text-gold' : 'text-navy/30'}`} /><span className="sr-only">{star} {star === 1 ? 'star' : 'stars'}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div><label htmlFor="name" className="label">Your name</label><input {...field('name')} type="text" autoComplete="name" maxLength={160} /></div>
            <div><label htmlFor="country" className="label">Country</label><input {...field('country')} type="text" list="countries" autoComplete="country-name" maxLength={80} /></div>
            <div><label htmlFor="roomType" className="label">Room</label><select {...field('roomType')}><option value="" disabled>Choose a room</option>{(rooms ?? []).map((room) => <option key={room._id}>{room.name}</option>)}<option>Not sure</option></select></div>
            <div><label htmlFor="nights" className="label">Nights</label><input {...field('nights')} type="number" inputMode="numeric" min={1} max={365} /></div>
            <div className="sm:col-span-2"><label htmlFor="reviewTitle" className="label">Title</label><input {...field('reviewTitle')} type="text" maxLength={160} /></div>
            <div className="sm:col-span-2"><label htmlFor="review" className="label">Your review</label><textarea {...field('review')} rows={6} maxLength={3000} /></div>
            <datalist id="countries">{countries.map((country) => <option key={country} value={country} />)}</datalist>
            {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
            <div className="sm:col-span-2"><button disabled={status === 'sending'} className="btn-dark w-full sm:w-auto">{status === 'sending' ? 'Sending…' : 'Send review'}</button></div>
          </form>
        </>
      )}
    </div>
  );
}
