import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import GuestScores from '../components/GuestScores';
import { API_BASE_URL, apiFetch } from '../lib/api';

interface Testimonial {
  _id: string; name: string; country?: string; rating: number; reviewTitle?: string; review: string; stayDuration?: string; createdAt: string;
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<Testimonial[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    apiFetch(`${API_BASE_URL}/testimonials`)
      .then((response) => response.json())
      .then((data: Testimonial[]) => {
        if (!Array.isArray(data)) throw new Error();
        // The same review is sometimes submitted twice.
        const seen = new Set<string>();
        if (current) setReviews(data.filter((item) => { const key = item.name + item.review; return !seen.has(key) && seen.add(key); }));
      })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [attempt]);

  return (
    <>
      <header className="wrap pb-14 pt-10 sm:pt-16">
        <h1 className="display max-w-[14ch]">Guest reviews of Calm Rest</h1>
        <p className="lead mt-6 max-w-[34rem]">Scores from travellers who booked and stayed, and messages left on this website.</p>
      </header>
      <section className="section bg-cream"><div className="wrap"><GuestScores placement="reviews_page" /></div></section>
      <section className="section wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="title">Left on this website</h2>
          <Link to="/write-review" className="btn-line">Write a review</Link>
        </div>
        {failed ? (
          <p role="status" className="lead">Reviews can’t load right now. <button type="button" className="link" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Try again</button></p>
        ) : reviews === null ? <div role="status" className="h-48 animate-pulse rounded-md bg-sand/50"><span className="sr-only">Loading reviews</span></div>
        : !reviews.length ? <p className="lead">No messages yet. If you stayed with us, yours could be the first.</p> : (
          <ul className="grid gap-x-12 md:grid-cols-2">
            {reviews.map((item) => (
              <li key={item._id} className="border-t border-sand py-8">
                <div className="flex" role="img" aria-label={`${item.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={18} aria-hidden="true" className={star <= item.rating ? 'fill-gold text-gold' : 'text-navy/25'} />)}</div>
                {item.reviewTitle && <h3 className="mt-4 text-xl">{item.reviewTitle}</h3>}
                <p className="mt-3 text-stone-650">{item.review}</p>
                <p className="mt-4 text-base">{[item.name, item.country].filter(Boolean).join(', ')} <span className="text-stone-650">({new Date(item.createdAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })})</span></p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
