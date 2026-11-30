export const origin = 'https://www.calmrestmidigama.com';
export const email = 'calmrestmidigama2017@gmail.com';
export const bookingUrl = 'https://www.booking.com/hotel/lk/the-calm-rest.html';
export const pages = new Map([
  ['/', ['Calm Rest Hotel in Midigama, Ahangama, Sri Lanka', 'Stay near Midigama Beach at Calm Rest. Browse rooms, find directions and check rates directly or on Booking.com.']],
  ['/rooms', ['Rooms at Calm Rest Midigama | Check Availability', 'Explore rooms at Calm Rest in Midigama. View room details and check availability for your arrival and departure dates.']],
  ['/location', ['Directions to Calm Rest Hotel | Midigama, Ahangama', 'Find Calm Rest in Midigama, Ahangama, Sri Lanka. Open the property map or contact the hotel for help with your arrival.']],
  ['/about', ['About Calm Rest | A Hotel in Midigama, Sri Lanka', 'Get to know Calm Rest in Midigama and plan your stay with room information, guest reviews and directions.']],
  ['/contact', ['Contact Calm Rest Hotel | Midigama Reservations', 'Contact the Calm Rest team about your stay in Midigama. Find the hotel phone number, email and guest enquiry form.']],
  ['/services', ['Guest Services at Calm Rest | Midigama', 'Plan your stay at Calm Rest. Explore room amenities and ask the team about transport or special requests for your travel dates.']],
  ['/testimonials', ['Guest Reviews of Calm Rest Hotel | Midigama', 'Read guest reviews of Calm Rest in Midigama, Sri Lanka, and share feedback from your stay.']],
]);

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function pageHead(path, room = null) {
  const meta = room ? [
    `${room.name} | Calm Rest Midigama`,
    room.description?.trim().slice(0, 180) || `Explore the ${room.name} at Calm Rest in Midigama and check your travel dates.`,
  ] : pages.get(path);
  if (!meta) return '<title data-seo>Calm Rest Midigama</title><meta data-seo name="robots" content="noindex, follow">';
  const [title, description] = meta.map(escapeHtml);
  const url = escapeHtml(origin + path);
  const hotel = { '@context': 'https://schema.org', '@type': 'Hotel', '@id': origin + '/#hotel',
    name: 'Calm Rest', alternateName: 'The Calm Rest', url: origin + '/', telephone: '+94412251712',
    sameAs: bookingUrl,
    address: { '@type': 'PostalAddress', streetAddress: 'Arachchi gedara, Midigama', addressLocality: 'Ahangama', addressCountry: 'LK' } };
  const homeHero = 'https://res.cloudinary.com/dcgfwnzzr/image/upload/f_auto,q_auto,c_limit,w_1600/v1761921975/Rooms/pic1_twzesv.jpg';
  return `<title data-seo>${title}</title>
<meta data-seo name="description" content="${description}">
<link data-seo rel="canonical" href="${url}">
${path === '/' ? '<link data-seo rel="preload" as="image" fetchpriority="high" href="' + homeHero + '">' : ''}
<meta data-seo property="og:type" content="website">
<meta data-seo property="og:url" content="${url}">
<meta data-seo property="og:title" content="${title}">
<meta data-seo property="og:description" content="${description}">
<meta data-seo name="twitter:card" content="summary">
<meta data-seo name="twitter:title" content="${title}">
<meta data-seo name="twitter:description" content="${description}">
${path === '/' ? '<script data-seo type="application/ld+json">' + JSON.stringify(hotel) + '</script>' : ''}`;
}

export function updateHead(path, room = null) {
  document.head.querySelectorAll('[data-seo]').forEach(node => node.remove());
  document.head.insertAdjacentHTML('beforeend', pageHead(path, room));
}
