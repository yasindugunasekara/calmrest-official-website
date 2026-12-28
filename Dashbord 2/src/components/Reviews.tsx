import { useCallback, useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { API_BASE_URL, apiFetch } from '../../services/api';
import { notify } from '../lib/notify';

type Review = {
  _id: string; name: string; country?: string; rating: number; reviewTitle?: string; review: string;
  roomType?: string; stayDuration?: string; createdAt: string; approved?: boolean;
};

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [busy, setBusy] = useState('');
  const [deleting, setDeleting] = useState('');

  const load = useCallback(async () => {
    try {
      const response = await apiFetch(`${API_BASE_URL}/testimonials/all`);
      if (!response.ok) throw new Error();
      setReviews(await response.json());
      setState('ready');
    } catch { setState('failed'); }
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void load(); }, [load]);

  const change = async (review: Review, init: RequestInit, apply: (list: Review[]) => Review[]) => {
    setBusy(review._id);
    try {
      const response = await apiFetch(`${API_BASE_URL}/testimonials/${review._id}`, init);
      if (!response.ok) throw new Error();
      setReviews(apply);
    } catch { notify('The review was not changed. Please try again.'); }
    finally { setBusy(''); setDeleting(''); }
  };
  const publish = (review: Review, approved: boolean) => change(review,
    { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ approved }) },
    list => list.map(item => item._id === review._id ? { ...item, approved } : item));
  const remove = (review: Review) => change(review, { method: 'DELETE' }, list => list.filter(item => item._id !== review._id));

  // Reviews saved before approval existed have no value and are already public.
  const waiting = reviews.filter(review => review.approved === false);
  const visible = reviews.filter(review => review.approved !== false);
  const button = 'min-h-11 px-4 rounded-xl text-sm font-semibold border transition-colors disabled:opacity-50';

  const list = (title: string, items: Review[], empty: string) => (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <h2 className="p-5 font-bold text-gray-800 border-b border-gray-100">{title} ({items.length})</h2>
      {!items.length && <p className="p-5 text-sm text-gray-500">{empty}</p>}
      <ul className="divide-y divide-gray-100">
        {items.map(review => (
          <li key={review._id} className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="min-w-0 text-sm">
              <p className="flex items-center gap-1 font-semibold text-gray-800"><Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />{review.rating} out of 5 {review.reviewTitle && <span className="ml-2">{review.reviewTitle}</span>}</p>
              <p className="mt-2 text-gray-700 whitespace-pre-line break-words max-w-3xl">{review.review}</p>
              <p className="mt-2 text-gray-500">{[review.name, review.country, review.roomType, review.stayDuration, new Date(review.createdAt).toLocaleDateString('en-GB')].filter(Boolean).join(', ')}</p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {deleting === review._id ? <>
                <button type="button" disabled={busy === review._id} className={`${button} bg-rose-600 border-rose-600 text-white hover:bg-rose-700`} onClick={() => remove(review)}>Delete permanently</button>
                <button type="button" className={`${button} border-gray-200 text-gray-700 hover:bg-gray-50`} onClick={() => setDeleting('')}>Keep</button>
              </> : <>
                <button type="button" disabled={busy === review._id} className={`${button} ${review.approved === false ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`} onClick={() => publish(review, review.approved === false)}>{review.approved === false ? 'Show on website' : 'Hide'}</button>
                <button type="button" className={`${button} border-gray-200 text-rose-700 hover:bg-rose-50`} onClick={() => setDeleting(review._id)}>Delete</button>
              </>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">Guest Reviews</h1>
        <p className="text-gray-500 text-sm mt-0.5">New reviews stay hidden until you show them on the website.</p>
      </div>
      {state === 'loading' && <p role="status" className="p-12 text-center text-gray-500">Loading reviews…</p>}
      {state === 'failed' && <p role="alert" className="p-12 text-center text-gray-600">Reviews could not load. <button type="button" className="underline" onClick={() => { setState('loading'); void load(); }}>Try again</button></p>}
      {state === 'ready' && <>{list('Waiting for you', waiting, 'Nothing is waiting.')}{list('On the website', visible, 'No reviews are public yet.')}</>}
    </div>
  );
}
