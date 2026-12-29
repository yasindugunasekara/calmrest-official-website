/**
 * Sections of the one-page home site, in page order. `page` is the older page on the same subject: it still
 * opens from search results, but links on the site always lead to the section, so each name has one destination. */
export const sections: { id: string; name: string; page?: string }[] = [
  { id: 'rooms', name: 'Rooms', page: '/rooms' },
  { id: 'house', name: 'The house', page: '/about' },
  { id: 'location', name: 'Location', page: '/location' },
  { id: 'reviews', name: 'Reviews', page: '/testimonials' },
  { id: 'faq', name: 'FAQ' },
  { id: 'contact', name: 'Contact', page: '/contact' },
];

/** Navigation tabs. Every tab scrolls to its part of the home page. */
export const tabs = [{ id: 'home', name: 'Home', href: '/' }, ...sections.map(({ id, name }) => ({ id, name, href: '/#' + id }))];
