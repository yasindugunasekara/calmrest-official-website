import React, { useState } from 'react';
import { LanguageContext } from './languageStore';

const translations = {
  en: {
    // Navigation
    home: 'Home',
    rooms: 'Rooms & Suites',
    about: 'About Us',
    services: 'Services',
    location: 'Location',
    testimonials: 'Testimonials',
    contact: 'Contact',
    profile: 'Profile',

    // Common
    bookNow: 'Book Now',
    checkRooms: 'View rooms and check availability',
    learnMore: 'Learn More',
    viewAll: 'View All',
    subscribe: 'Subscribe',

    // Home page
    heroTitle: 'Stay at Calm Rest in Midigama, Sri Lanka',
    heroSubtitle: 'Explore our rooms in Midigama, Ahangama, and check availability for your stay.',
    aboutTitle: 'About Calm Rest',
    aboutText: 'Compare room options, see what guests have shared and find directions to the hotel.',
    featuredRooms: 'Featured Rooms',
    ourServices: 'Our Services',

    // Footer
    newsletter: 'Newsletter',
    newsletterText: 'Stay updated with our latest offers and events',
    followUs: 'Follow Us',
    contactInfo: 'Contact Information',
  },
  de: {
    // Navigation
    home: 'Startseite',
    rooms: 'Zimmer & Suiten',
    about: 'Über Uns',
    services: 'Dienstleistungen',
    location: 'Standort',
    testimonials: 'Bewertungen',
    contact: 'Kontakt',
    profile: 'Profil',

    // Common
    bookNow: 'Jetzt Buchen',
    checkRooms: 'Zimmer und Verfügbarkeit ansehen',
    learnMore: 'Mehr Erfahren',
    viewAll: 'Alle Anzeigen',
    subscribe: 'Abonnieren',

    // Home page
    heroTitle: 'Willkommen im Calm Rest in Midigama',
    heroSubtitle: 'Entdecken Sie unsere Zimmer in Midigama, Ahangama.',
    aboutTitle: 'Über Calm Rest',
    aboutText: 'Vergleichen Sie die Zimmer, lesen Sie Gästebewertungen und finden Sie den Weg zum Hotel.',
    featuredRooms: 'Empfohlene Zimmer',
    ourServices: 'Unsere Dienstleistungen',

    // Footer
    newsletter: 'Newsletter',
    newsletterText: 'Bleiben Sie über unsere neuesten Angebote und Events informiert',
    followUs: 'Folgen Sie Uns',
    contactInfo: 'Kontaktinformationen',
  },
  zh: {
    // Navigation
    home: '首页',
    rooms: '客房套房',
    about: '关于我们',
    services: '服务',
    location: '位置',
    testimonials: '客户评价',
    contact: '联系我们',
    profile: '个人资料',

    // Common
    bookNow: '立即预订',
    checkRooms: '查看客房和可订日期',
    learnMore: '了解更多',
    viewAll: '查看全部',
    subscribe: '订阅',

    // Home page
    heroTitle: '欢迎来到米迪加马的 Calm Rest 酒店',
    heroSubtitle: '查看米迪加马的客房和入住日期。',
    aboutTitle: '关于宁静休憩',
    aboutText: '比较客房、阅读住客评价并查看前往酒店的路线。',
    featuredRooms: '精选客房',
    ourServices: '我们的服务',

    // Footer
    newsletter: '新闻通讯',
    newsletterText: '及时了解我们的最新优惠和活动',
    followUs: '关注我们',
    contactInfo: '联系信息',
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key: string): string => {
    return translations[language as keyof typeof translations]?.[key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
