import { bookingUrl } from './booking.js';
import { address, amenities, faqs, geo, mapsUrl, nearby, phone, phoneLabel, practical, whatsappLabel } from './facts.js';
import { roomAmenities, roomSummary } from './rooms.js';

export const origin = 'https://www.calmrestmidigama.com';
export const email = 'calmrestmidigama2017@gmail.com';
/** Opens a new message in the guest's own email app, already addressed to the house. */
export const mailUrl = `mailto:${email}?subject=${encodeURIComponent('Question about Calm Rest')}`;
export const pages = new Map([
  ['/', ['Calm Rest Hotel, Midigama | Guesthouse near the Beach, Sri Lanka', 'Calm Rest is a quiet guesthouse in Midigama, Ahangama, a 6-minute walk from Midigama Beach, with free unlimited fast Wi-Fi for remote work. Book on Booking.com.']],
  ['/rooms', ['Rooms at Calm Rest Midigama | Photos and Amenities', 'Compare the rooms at Calm Rest in Midigama: photos, beds, size, air conditioning and Wi-Fi. Then book your stay on Booking.com.']],
  ['/location', ['Calm Rest Location | Midigama Beach, Weligama, Mirissa', 'Calm Rest is in Midigama, Ahangama, a 6-minute walk from Midigama Beach. See Ram’s surf point, Weligama, Mirissa and Galle Fort on the map.']],
  ['/about', ['About Calm Rest | A Guesthouse in Midigama, Sri Lanka', 'See photos of the house, balconies and garden at Calm Rest, what is included in your stay, check-in times and house rules.']],
  ['/contact', ['Contact Calm Rest Hotel | WhatsApp, Phone and Email', 'Ask Calm Rest in Midigama about rooms, arrival times or airport transfers. Message us on WhatsApp, call, or send an email.']],
  ['/testimonials', ['Guest Reviews of Calm Rest Hotel | Midigama', 'See how guests score Calm Rest in Midigama for staff, location, cleanliness and comfort, and share feedback from your stay.']],
]);

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

// "<" is escaped so catalogue text can never close the script element.
const jsonLd = data => `<script data-seo type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</script>`;
const photo = name => `${origin}/photos/${name}`;
const ogImage = photo('calm-rest-midigama-og.jpg');

const hotel = {
  '@type': 'Hotel', '@id': origin + '/#hotel',
  name: 'Calm Rest', alternateName: ['The Calm Rest', 'Calm Rest Hotel', 'Calm Rest Midigama'],
  description: pages.get('/')[1], url: origin + '/', telephone: phone, email, sameAs: bookingUrl, hasMap: mapsUrl,
  image: ['aerial-1280.webp', 'house-1100.webp', 'balcony-1200.webp', 'bed-morning-1200.webp', 'house-night-1200.webp'].map(photo),
  address: { '@type': 'PostalAddress', streetAddress: address.street, addressLocality: address.town, postalCode: address.postcode, addressCountry: 'LK' },
  geo: { '@type': 'GeoCoordinates', ...geo },
  checkinTime: '11:00', checkoutTime: '11:00', paymentAccepted: 'Cash',
  amenityFeature: amenities.map(name => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
};

function breadcrumb(items) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: origin + path })) };
}

function structuredData(path, room) {
  if (room) {
    return [{
      '@type': 'HotelRoom', '@id': `${origin}${path}#room`, name: room.name, url: origin + path, description: roomSummary(room),
      image: (room.images ?? []).slice(0, 6),
      ...(room.bed ? { bed: { '@type': 'BedDetails', typeOfBed: room.bed } } : {}),
      ...(room.guests ? { occupancy: { '@type': 'QuantitativeValue', maxValue: room.guests, unitCode: 'C62' } } : {}),
      ...(Number.parseFloat(room.size) ? { floorSize: { '@type': 'QuantitativeValue', value: Number.parseFloat(room.size), unitCode: 'MTK' } } : {}),
      amenityFeature: roomAmenities(room).map(name => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      containedInPlace: { '@id': origin + '/#hotel' },
    }, breadcrumb([['Home', '/'], ['Rooms', '/rooms'], [room.name, path]])].map(jsonLd).join('\n');
  }
  if (path === '/') {
    return [hotel, { '@type': 'WebSite', '@id': origin + '/#website', name: 'Calm Rest', url: origin + '/' },
      { '@type': 'FAQPage', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }].map(jsonLd).join('\n');
  }
  return jsonLd(breadcrumb([['Home', '/'], [pages.get(path)[0].split(' | ')[0], path]]));
}

/**
 * @param {string} path
 * @param {any} [room]
 */
export function pageHead(path, room = null) {
  const meta = room ? [`${room.name} | Calm Rest Midigama`, roomSummary(room).slice(0, 180)] : pages.get(path);
  if (!meta) return '<title data-seo>Calm Rest Midigama</title><meta data-seo name="robots" content="noindex, follow">';
  const [title, description] = meta.map(escapeHtml);
  const url = escapeHtml(origin + path);
  const image = escapeHtml(room?.images?.[0]?.startsWith('https://') ? room.images[0] : ogImage);
  return `<title data-seo>${title}</title>
<meta data-seo name="description" content="${description}">
<meta data-seo name="robots" content="index, follow, max-image-preview:large">
<link data-seo rel="canonical" href="${url}">
${path === '/' ? `<link data-seo rel="preload" as="image" type="image/webp" fetchpriority="high" media="(max-width: 639px)" href="/photos/house-800.webp" imagesrcset="/photos/house-480.webp 480w, /photos/house-800.webp 800w, /photos/house-1100.webp 1100w" imagesizes="100vw">
<link data-seo rel="preload" as="image" type="image/webp" fetchpriority="high" media="(min-width: 640px)" href="/photos/house-wide-1280.webp" imagesrcset="/photos/house-wide-1280.webp 1280w, /photos/house-wide-2000.webp 2000w" imagesizes="100vw">` : ''}
<meta data-seo property="og:type" content="website">
<meta data-seo property="og:site_name" content="Calm Rest Midigama">
<meta data-seo property="og:url" content="${url}">
<meta data-seo property="og:title" content="${title}">
<meta data-seo property="og:description" content="${description}">
<meta data-seo property="og:image" content="${image}">
<meta data-seo name="twitter:card" content="summary_large_image">
<meta data-seo name="twitter:title" content="${title}">
<meta data-seo name="twitter:description" content="${description}">
<meta data-seo name="twitter:image" content="${image}">
${structuredData(path, room)}`;
}

/** Plain-text summary for AI assistants, published at /llms.txt. */
export function llmsText() {
  return `# Calm Rest, Midigama

> ${pages.get('/')[1]}

- Name: Calm Rest (listed on Booking.com as The Calm Rest)
- Type: Guesthouse
- Address: ${address.street}, ${address.town} ${address.postcode}, ${address.country}
- Coordinates: ${geo.latitude}, ${geo.longitude}
- WhatsApp: ${whatsappLabel}
- Mobile (calls): ${phoneLabel}
- Email: ${email}
- Reservations: ${bookingUrl}

## Practical information

${practical.map(([name, value]) => `- ${name}: ${value}`).join('\n')}

## Places nearby (approximate road distance)

${nearby.map(([name, distance, reason]) => `- ${name}, ${distance}: ${reason}`).join('\n')}

## Pages

${[...pages].map(([path, [title, description]]) => `- [${title.split(' | ')[0]}](${origin}${path}): ${description}`).join('\n')}

## Questions guests ask

${faqs.map(([question, answer]) => `### ${question}\n\n${answer}`).join('\n\n')}
`;
}

/**
 * @param {string} path
 * @param {object | null} [room]
 */
export function updateHead(path, room = null) {
  document.head.querySelectorAll('[data-seo]').forEach(node => node.remove());
  document.head.insertAdjacentHTML('beforeend', pageHead(path, room));
}
