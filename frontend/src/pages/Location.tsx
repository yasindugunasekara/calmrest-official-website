import { address, mapsUrl, whatsappUrl } from '../../seo/facts.js';
import NearbyPlaces from '../components/NearbyPlaces';
import { trackEvent } from '../utils/analytics';

export default function Location() {
  return (
    <>
      <header className="wrap grid gap-6 pb-12 pt-10 sm:pt-16 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h1 className="display">Where to find Calm Rest</h1>
          <p className="lead mt-5">{address.street}, {address.town} {address.postcode}, {address.country}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" onClick={() => trackEvent('view_map', { map_service: 'google_maps' })}>Open in Google Maps</a>
          <a href={whatsappUrl} className="btn-line" onClick={() => trackEvent('whatsapp_click', { placement: 'location' })}>Ask for directions</a>
        </div>
      </header>
      <div className="h-[55svh] min-h-[20rem] bg-sand">
        <iframe title="Map showing Calm Rest in Midigama" loading="lazy" allowFullScreen className="h-full w-full border-0" referrerPolicy="strict-origin-when-cross-origin"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.2338415574786!2d80.39489967498828!3d5.962492394022205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae114e826db1595%3A0x7689ea709c4b1cf2!2sCalm%20Rest!5e0!3m2!1sen!2slk!4v1758386795272!5m2!1sen!2slk" />
      </div>
      <section id="attractions" className="section wrap">
        <h2 className="title">Places near Calm Rest</h2>
        <p className="lead mb-10 mt-4">Press a name to open the route from the house. Road distances are approximate.</p>
        <NearbyPlaces />
      </section>
      <section id="directions" className="section bg-cream">
        <div className="wrap max-w-[52rem]">
          <h2 className="title">Getting here</h2>
          <p className="lead mt-5">Midigama railway station is about 1 km from the house. By taxi or tuk-tuk, show the driver the address above.</p>
          <p className="lead mt-4">From the airport, we can arrange a shuttle for a fee. <a href={whatsappUrl} className="link" onClick={() => trackEvent('whatsapp_click', { placement: 'location_shuttle' })}>Send us your flight details</a>.</p>
        </div>
      </section>
    </>
  );
}
