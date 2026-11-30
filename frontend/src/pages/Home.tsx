import type { Room } from "../types";
import { imageUrl } from "../lib/images";
import { API_BASE_URL, apiFetch } from "../lib/api";
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Star,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Utensils,
  Waves,
  ParkingCircle,
  Bed,
  Users,
  Maximize,
  Bath,
  Shield,
  Wine,
  Tv,
  Wind,
  Phone,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../contexts/useLanguage';
import { useSectionTracking } from '../hooks/useSectionTracking';
import { trackEvent } from '../utils/analytics';
import BookingPartner from '../components/BookingPartner';

const iconMap: Record<string, React.ReactNode> = {
  Wifi: <Wifi size={16} />,
  Car: <Car size={16} />,
  Coffee: <Coffee size={16} />,
  Dumbbell: <Dumbbell size={16} />,
  Utensils: <Utensils size={16} />,
  Waves: <Waves size={16} />,
  ParkingCircle: <ParkingCircle size={16} />,
  Parking: <Car size={16} />,
  Star: <Star size={16} />,
  Bed: <Bed size={16} />,
  Users: <Users size={16} />,
  Bath: <Bath size={16} />,
  Tv: <Tv size={16} />,
  Wind: <Wind size={16} />,
  AirConditioning: <Wind size={16} />,
  Shield: <Shield size={16} />,
  Wine: <Wine size={16} />,
  Phone: <Phone size={16} />,
  Sparkles: <Sparkles size={16} />,
  ConciergeBell: <Sparkles size={16} />,
  Luggage: <Sparkles size={16} />,
};

const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  // Section Tracking
  const heroRef = useSectionTracking('Hero');
  const aboutRef = useSectionTracking('About Teaser');
  const featuredRef = useSectionTracking('Featured Rooms');
  const servicesRef = useSectionTracking('Services');
  const testimonialsRef = useSectionTracking('Testimonials Teaser');

  useEffect(() => {
    const savedScroll = sessionStorage.getItem("homeScrollPosition");
    if (savedScroll) {
      window.scrollTo({ top: parseInt(savedScroll, 10), behavior: "instant" });
      sessionStorage.removeItem("homeScrollPosition");
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await apiFetch(`${API_BASE_URL}/rooms/`);
        const data = await response.json();
        setRooms(data);
      } catch (error) {
        console.error('Error fetching rooms:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const featuredRooms = rooms.slice(0, 3);

  const roomHref = (roomId: string) => `/rooms/${roomId}`;
  const handleCardClick = (roomId: string) => {
    sessionStorage.setItem("homeScrollPosition", window.scrollY.toString());
    navigate(roomHref(roomId));
  };

  const services = [
    { icon: <Wifi className="w-8 h-8" />, title: 'Free Wi-Fi', description: 'Wi-Fi is available at the property.' },
    { icon: <Car className="w-8 h-8" />, title: 'Airport transfers', description: 'Ask about arranging a paid airport shuttle.' },
    { icon: <Star className="w-8 h-8" />, title: 'Guest enquiries', description: 'Contact the team with questions before your stay.' },
    { icon: <ParkingCircle className="w-8 h-8" />, title: 'Free private parking', description: 'On-site parking is available for guests.' },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden">
      {/* 🌅 Hero Section */}
      <section ref={heroRef} className="relative min-h-[90vh] flex flex-col items-center justify-center text-center text-white px-6 md:px-10">
        <div
          className="absolute inset-0 bg-cover bg-center md:bg-fixed"
          style={{
            backgroundImage:
              "url(https://res.cloudinary.com/dcgfwnzzr/image/upload/f_auto,q_auto,c_limit,w_1600/v1761921975/Rooms/pic1_twzesv.jpg)",
          }}
        />
        <div className="absolute inset-0 bg-navy bg-opacity-70" />
        <div className="relative z-10 max-w-5xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-serif leading-tight">
            {t("heroTitle")}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
            {t("heroSubtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book"
              className="bg-gold text-white px-10 sm:px-14 py-3 sm:py-4 text-base sm:text-lg font-medium hover:bg-opacity-90 rounded transition-transform duration-300 hover:scale-105"
              onClick={() => {
                trackEvent('cta_click', { button_name: 'Hero Book Now', target_url: '/book' });
              }}
            >
              {t("bookNow")}
            </Link>
            <Link to="/rooms"
              className="border-2 border-white text-white px-10 sm:px-14 py-3 sm:py-4 text-base sm:text-lg font-medium hover:bg-white hover:text-navy transition-all rounded"
            >
              {t("checkRooms")}
            </Link>
          </div>
        </div>
      </section>
      {/* 🏨 About Section */}
      <section ref={aboutRef} className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-navy font-serif">
                {t("aboutTitle")}
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
                {t("aboutText")}
              </p>

              <button
                className="bg-gold text-white px-6 sm:px-8 py-3 rounded hover:bg-opacity-90 transition-all duration-300 font-medium"
                onClick={() => {
                  trackEvent('cta_click', { button_name: 'About Learn More', target_url: '/about' });
                  navigate("/about");
                  }}

              >
                {t("learnMore")}
              </button>
            </div>

            <div className="relative">
              <img
                src="https://res.cloudinary.com/dcgfwnzzr/image/upload/f_auto,q_auto,c_limit,w_1600/v1767077294/DSC02255_kj4kat.jpg"
                alt="Hotel Interior"
                className="rounded-lg shadow-lg w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>
      {/* ✅ Updated Featured Rooms Section (Fetch from MongoDB) */}{" "}
      <section ref={featuredRef} className="py-20 bg-cream">
        {" "}
        <div className="max-w-7xl mx-auto px-4">
          {" "}
          <div className="text-center mb-16">
            {" "}
            <h2 className="text-4xl font-bold mb-4 text-navy font-serif">
              {t("featuredRooms")}
            </h2>{" "}
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              {" "}
              Compare room photos, amenities and availability in Midigama.{" "}
            </p>{" "}
          </div>{" "}
          {loading ? (
            <p className="text-center text-gray-600 text-lg">
              Loading rooms...
            </p>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {" "}
              {featuredRooms.map((room) => (
                <div
                  key={room._id}
                  onClick={() => handleCardClick(room._id)}
                  className="scroll-mt-24 bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-2xl hover:border-gold/30 border border-transparent cursor-pointer transition-all duration-500 flex flex-col justify-between"
                >
                  {/* Room Card Image */}
                  <div className="relative overflow-hidden">
                    {((room.images && room.images.length > 0 && !room.images[0].includes("placehold") && !room.images[0].includes("placeholder")) || (room.image && !room.image.includes("placehold") && !room.image.includes("placeholder"))) ? (
                      <img
                        src={imageUrl(room.images?.[0] || room.image, 640)}
                        srcSet={`${imageUrl(room.images?.[0] || room.image, 400)} 400w, ${imageUrl(room.images?.[0] || room.image, 640)} 640w, ${imageUrl(room.images?.[0] || room.image, 960)} 960w`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy" decoding="async" width={640} height={640}
                        alt={room.name}
                        className="w-full aspect-square object-contain group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full aspect-square bg-gradient-to-b from-[#efe6dc] via-[#dcd0c0] to-[#bcaea0] flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_60%)] pointer-events-none" />
                        <span className="text-3xl font-serif font-bold text-[#45392e] tracking-wide select-none text-center px-4 drop-shadow-[0_1px_2px_rgba(255,255,255,0.3)]">
                          Calm Rest Suite
                        </span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-gold text-white px-3.5 py-1.5 rounded font-semibold shadow-md text-sm">
                      ${room.price}/night
                    </div>
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide shadow-sm">
                      {room.category || "Standard"}
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2 gap-2">
                        <h3 className="text-xl font-bold text-navy font-serif group-hover:text-gold transition-colors duration-300 line-clamp-1">
                          {room.name}
                        </h3>
                        {room.rating != null && room.rating > 0 && (<div className="flex items-center space-x-1 flex-shrink-0 text-gray-700 bg-gray-50 px-2.5 py-1 rounded border border-gray-100 shadow-sm">
                          <Star fill="#d4af37" className="text-gold w-3.5 h-3.5" />
                          <span className="font-bold text-sm text-navy">{room.rating}</span>
                        </div>)}
                      </div>
                      <p className="text-gray-500 mb-4 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                        {room.description}
                      </p>

                      {/* Details Bar */}
                      <div className="flex items-center justify-between border-t border-b border-gray-100 py-3 mb-4 text-xs sm:text-sm text-gray-600">
                        <div className="flex items-center space-x-1.5">
                          <Bed size={15} className="text-gold" />
                          <span>{room.bed}</span>
                        </div>
                        <div className="h-4 w-px bg-gray-200" />
                        <div className="flex items-center space-x-1.5">
                          <Users size={15} className="text-gold" />
                          <span>{room.guests} Guests</span>
                        </div>
                        <div className="h-4 w-px bg-gray-200" />
                        <div className="flex items-center space-x-1.5">
                          <Maximize size={15} className="text-gold" />
                          <span>{room.size}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {room.features?.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-1 text-xs bg-cream/70 text-navy px-2.5 py-1 rounded-md border border-gold/10 hover:border-gold/30 transition-all duration-300"
                          >
                            <span className="text-gold">{iconMap[feature.icon] || <Sparkles size={14} />}</span>
                            <span className="font-semibold text-gray-700">{feature.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Book & Details buttons */}
                    <div className="flex space-x-3 mt-4">
                      <button
                        className="flex-1 bg-navy text-white py-2 px-4 rounded hover:bg-gold hover:text-navy transition-all duration-300 font-semibold text-xs uppercase tracking-wider"
                        onClick={(e) => {
                          e.stopPropagation();
                          trackEvent('cta_click', { button_name: 'Room Card Book Now', room_name: room.name });
                          navigate(`/book?room=${room._id}`);
                        }}
                      >
                        Book Now
                      </button>
                      <Link
                      to={roomHref(room._id)}
                      aria-label={"View details for " + room.name}
                        className="px-5 py-2 border border-gold text-gold rounded hover:bg-gold hover:text-white transition-all duration-300 text-xs font-semibold uppercase tracking-wider"
                        onClick={(e) => {
                          e.stopPropagation();
                          trackEvent('cta_click', { button_name: 'Room Card Details', room_name: room.name });
                          sessionStorage.setItem("homeScrollPosition", window.scrollY.toString());
                        }}
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}{" "}
            </div>
          )}{" "}
          <div className="text-center mt-12">
            {" "}
            <button
              className="bg-navy text-white px-8 py-3 rounded hover:bg-opacity-90 transition-all duration-300 font-medium inline-flex items-center space-x-2"
              onClick={() => {
                trackEvent('cta_click', { button_name: 'View All Rooms', target_url: '/rooms' });
                window.scrollTo({ top: 0, behavior: "auto" });
                setTimeout(() => {
                  navigate("/rooms");
                }, 500);
              }}
            >
              {" "}
              <span>{t("viewAll")}</span> <ArrowRight size={18} />{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <BookingPartner placement="home" />
      {/* 💼 Services */}
      <section ref={servicesRef} className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-navy font-serif">
            {t("ourServices")}
          </h2>
          <p className="text-base sm:text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
            Plan your arrival and check which amenities come with your room.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-cream p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-navy">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 💬 Testimonials */}
      <section ref={testimonialsRef} className="py-16 md:py-20 bg-gold text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-serif">
            What Our Guests Say
          </h2>
          <p className="text-base sm:text-xl text-white/90 mb-10">
            Testimonials from our valued guests
          </p>

          <Link to="/testimonials"
            className="mt-8 bg-navy text-white px-6 sm:px-8 py-3 rounded hover:bg-opacity-90 transition-all duration-300 font-medium inline-flex items-center space-x-2"
            onClick={() => {
              trackEvent('cta_click', { button_name: 'Home Read More Reviews', target_url: '/testimonials' });

            }}
          >
            <span>Read More Reviews</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
