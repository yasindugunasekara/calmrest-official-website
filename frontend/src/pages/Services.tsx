import { useEffect } from 'react';

export default function Services() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://res.cloudinary.com/dcgfwnzzr/image/upload/f_auto,q_auto,c_limit,w_1600/v1767077422/DSC00479_aifbwb.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-navy bg-opacity-70" />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif">
            Guest services at Calm Rest Midigama
          </h1>
          <p className="text-xl text-white/90">
            Room amenities, arrival information and requests for your stay.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16 grid gap-8">
        <article><h2 className="font-serif text-3xl mb-3">Guest amenities</h2><p>Calm Rest has free Wi-Fi, free private parking, a garden and a terrace. <a href="/rooms" className="underline">Compare rooms and check your dates</a> before booking.</p></article>
        <article><h2 className="font-serif text-3xl mb-3">Getting to the hotel</h2><p>Use our <a href="/location" className="underline">Midigama map and directions</a> to plan your arrival. <a href="/contact" className="underline">Contact the team</a> to ask about the paid airport shuttle.</p></article>
        <article><h2 className="font-serif text-3xl mb-3">Special requests</h2><p>If you need help with transport or a particular room feature, <a className="underline" href="/contact">ask the hotel team</a> about arrangements for your dates.</p></article>
      </section>
    </div>
  );
}
