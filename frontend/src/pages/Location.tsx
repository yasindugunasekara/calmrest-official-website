import { email } from '../../seo/site.js';
import { useEffect } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const Location = () => {
 useEffect(() => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}, []);

  return (
    <div className="min-h-screen bg-white relative">


      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://res.cloudinary.com/dcgfwnzzr/image/upload/f_auto,q_auto,c_limit,w_1600/v1761979536/pexels-asadphoto-3155661_axko0o.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-navy bg-opacity-70" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif">
            Directions to Calm Rest in Midigama
          </h1>
          <p className="text-xl text-white/90">
            Find our hotel in Midigama, Ahangama, Sri Lanka.
          </p>
        </div>
      </section>

      {/* Address & Contact */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gold p-4 rounded-full">
                <MapPin className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4 text-navy font-serif">Calm Rest Hotel</h2>
            <div className="text-lg text-gray-700 space-y-2 mb-8">
              <p>Arachchi gedara</p>
              <p>Midigama</p>
              <p>Ahangama</p>
              <p> Sri Lanka</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-5 h-5 text-gold" />
                <a className="text-gray-700" href="tel:+94785907779">+94 785907779 (Call or WhatsApp)</a>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-5 h-5 text-gold" />
                <a className="text-gray-700" href={"mailto:" + email}>{email}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Location Info */}
      <section className="py-20 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
        {/* Map */}
        <div>
          <div className="rounded-lg overflow-hidden h-96">
            <iframe
              title="Calm Rest Hotel Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.2338415574786!2d80.39489967498828!3d5.962492394022205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae114e826db1595%3A0x7689ea709c4b1cf2!2sCalm%20Rest!5e0!3m2!1sen!2slk!4v1758386795272!5m2!1sen!2slk"
              width="100%"
              height="100%"
              className="border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <div className="text-center mt-4">
            <a href="https://www.google.com/maps/place/Calm+Rest/@5.9624924,80.3948997,17z/data=!4m9!3m8!1s0x3ae114e826db1595:0x7689ea709c4b1cf2!5m2!4m1!1i2!8m2!3d5.9624924!4d80.3974746!16s%2Fg%2F11cn2zv5kz" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("view_map", { map_service: "google_maps" })} className="inline-block bg-gold text-white px-6 py-2 rounded">Open Calm Rest in Google Maps</a>
          </div>
        </div>

        {/* Location Info */}
        <div>
          <h2 id="directions" className="text-3xl font-bold mb-6 text-navy font-serif">Getting here</h2>
          <p className="text-lg text-gray-700 mb-6">Open the Calm Rest pin and choose Directions in Google Maps for a route from your starting point. If you are arriving by train or taxi, <a href="/contact" className="underline">contact the hotel</a> for help with the last part of your journey.</p>
          <h2 id="attractions" className="text-2xl font-bold mb-4 text-navy font-serif">Midigama Beach</h2>
          <p className="text-gray-700">Calm Rest is near Midigama Beach. Ask the team for the walking route from the property to the beach.</p>
        </div>
      </section>
    </div>
  );
};

export default Location;
