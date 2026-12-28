import { directionsUrl, nearby } from '../../seo/facts.js';
import { trackEvent } from '../utils/analytics';

/** Places near the hotel. Each name opens the route from Calm Rest in Google Maps. */
export default function NearbyPlaces({ names }: { names?: string[] }) {
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {nearby.filter(([name]) => !names || names.includes(name)).map(([name, distance, reason, search]) => (
        <li key={name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-5 border-t border-navy/15 py-5">
          <h3 className="text-xl">
            <a href={directionsUrl(search)} target="_blank" rel="noopener noreferrer" className="underline decoration-gold decoration-1 underline-offset-4 hover:text-gold-deep"
              onClick={() => trackEvent('view_map', { map_service: 'google_maps', place: name })}>{name}</a>
          </h3>
          <span className="whitespace-nowrap font-semibold">{distance}</span>
          <p className="col-span-2 mt-1 text-stone-650">{reason}</p>
        </li>
      ))}
    </ul>
  );
}
