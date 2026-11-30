import { bookingUrl } from "../../seo/booking.js";
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/useLanguage';
import { trackEvent } from '../utils/analytics';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();



  const navigation = [
    { name: t('home'), href: '/' },
    { name: t('rooms'), href: '/rooms' },
    { name: t('about'), href: '/about' },
    // { name: t('services'), href: '/services' },
    { name: t('location'), href: '/location' },
    { name: t('testimonials'), href: '/testimonials' },
    { name: t('contact'), href: '/contact' },
    { name: 'My account', href: '/profile' },
  ];

  return (
    <>
      {/* Main navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-13 h-13  rounded-full flex items-center justify-center">
                  <img
                    src="https://res.cloudinary.com/dcgfwnzzr/image/upload/f_auto,q_auto,c_limit,w_1600/v1760970811/calmrest_logo_vbuoxu.png"
                    alt="Calm Rest logo"
                    className="w-10 h-10 object-cover rounded-full"
                  />
                </div>
                <div>
                  <span className="text-2xl font-bold text-navy font-serif">Calm Rest</span>
                  {/* <p className="text-sm text-gray-600">Luxury Hotel</p> */}
                </div>
              </Link>
            </div>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() =>
                    trackEvent("nav_click", {
                      link_name: item.name,
                      target_url: item.href,
                    })
                  }
                  className={`text-sm font-medium transition-colors hover:text-gold ${
                    location.pathname === item.href
                      ? "text-gold border-b-2 border-gold"
                      : "text-navy"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <a href={bookingUrl} referrerPolicy="no-referrer"
                className="bg-gold text-white px-6 py-2 rounded hover:bg-opacity-90 transition-all duration-300 font-medium"
                onClick={() => {
                  trackEvent("cta_click", {
                    button_name: "Navbar Book Now",
                    target_url: bookingUrl,
                  });
                }}
              >
                {t("bookNow")}
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                type="button"
                aria-label={isOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
                className="text-navy hover:text-gold transition-colors"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors ${
                    location.pathname === item.href
                      ? 'text-gold bg-cream'
                      : 'text-navy hover:text-gold hover:bg-cream'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 pt-2">
                <a href={bookingUrl} referrerPolicy="no-referrer"
                  className="block w-full rounded bg-gold px-6 py-2 text-center font-medium text-white hover:bg-opacity-90"
                  onClick={() => {
                    setIsOpen(false);
                    trackEvent("cta_click", { button_name: "Navbar Book Now Mobile", target_url: bookingUrl });
                  }}
                >
                  {t('bookNow')}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
