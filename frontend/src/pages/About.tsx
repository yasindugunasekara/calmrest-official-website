import { useEffect } from 'react';
import { useSectionTracking } from '../hooks/useSectionTracking';

const About = () => {
  // Section Tracking
  const storyRef = useSectionTracking('Our Story');

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);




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
            About Calm Rest
          </h1>
          <p className="text-xl text-white/90">
            Plan your stay in Midigama, Ahangama.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-navy font-serif">Our hotel in Midigama</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">Calm Rest is a guesthouse near Midigama Beach in Ahangama, on Sri Lanka’s south coast. Guests can relax in the garden or on the terrace. Browse the room photos and amenities to choose a room for your stay.</p>
              <p className="text-lg text-gray-700"><a className="underline" href="/rooms">Compare rooms</a> or <a className="underline" href="/location">get directions to Calm Rest</a>.</p>
            </div>
            <div className="relative">
              <img
                src="https://res.cloudinary.com/dcgfwnzzr/image/upload/f_auto,q_auto,c_limit,w_1600/v1767077354/529911268_mdmgvu.jpg"
                alt="Calm Rest in Midigama"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      {/* Values */}
      {/* Timeline */}
      {/* Team */}
      {/* Stats */}
      {/* Keep your existing JSX for these sections */}
    </div>
  );
};

export default About;
