// Property facts shown to guests, search engines and AI assistants.
// Source: the hotel's own Booking.com listing, checked on 28 December 2026.
// Check-in times come from the owner (29 December 2026) and replace the ones on that listing.
// Change a fact here and every page, structured data block and llms.txt follows.
// Calls go to the mobile number and messages go to the WhatsApp number.
export const phone = '+94710363045';
export const phoneLabel = '+94 71 036 3045';
export const whatsappLabel = '+94 78 590 7779';
export const whatsappUrl = 'https://wa.me/94785907779';
export const mapsUrl = 'https://www.google.com/maps/place/Calm+Rest/@5.9624924,80.3948997,17z/data=!4m9!3m8!1s0x3ae114e826db1595:0x7689ea709c4b1cf2!5m2!4m1!1i2!8m2!3d5.9624924!4d80.3974746!16s%2Fg%2F11cn2zv5kz';
export const geo = { latitude: 5.9624924, longitude: 80.3974746 };
export const address = { street: 'Arachchi gedara, Midigama', town: 'Ahangama', postcode: '80650', country: 'Sri Lanka' };

export const bookingScore = {
  overall: 9.1, reviews: 19, checked: 'December 2026',
  parts: [['Free Wi-Fi', 10], ['Staff', 9.8], ['Location', 9.7], ['Value for money', 9.7], ['Cleanliness', 9.4], ['Comfort', 9.3], ['Facilities', 8.8]],
};

export const practical = [
  ['Check-in', '11:00 am to midnight'],
  ['Check-out', '10:00 am to 11:00 am'],
  ['Payment', 'Cash only, at the property'],
  ['Wi-Fi', 'Free, fast and unlimited. Good for remote work'],
  ['Parking', 'Free, on site'],
  ['Children', 'Welcome'],
  ['Airport shuttle', 'Available for a fee'],
];

export const amenities = ['Free unlimited fast Wi-Fi', 'Free on-site parking', 'Children welcome', 'Garden', 'Terrace', 'Daily housekeeping', 'Room service', 'Bike hire', 'Paid airport shuttle'];

// Road distances from the house, rounded. Measured with OpenStreetMap data on 28 December 2026.
/** @type {[name: string, distance: string, reason: string, search: string][]} */
export const nearby = [
  ['Midigama Beach', '6-minute walk', 'The nearest beach, known for surfing', 'Midigama Beach'],
  ['Ram’s surf point', '500 m', 'A fast reef wave for experienced surfers', 'Ram\'s Surfing Beach, Midigama'],
  ['Midigama railway station', '1 km', 'Coastal line trains towards Galle and Matara', 'Midigama Railway Station'],
  ['Kushtarajagala', '3 km', 'An old statue carved into a rock', 'Kushtarajagala Weligama'],
  ['Weligama Beach', '4 km', 'A wide sandy bay, popular for first surf lessons', 'Weligama Beach'],
  ['Ahangama', '4.5 km', 'Cafes, restaurants and shops', 'Ahangama'],
  ['Kabalana', '6 km', 'Another popular surf beach', 'Kabalana Beach'],
  ['Mirissa Beach', '10.5 km', 'Swimming, whale watching trips and Coconut Tree Hill', 'Mirissa Beach'],
  ['Koggala Lake', '11 km', 'Boat trips between small islands', 'Koggala Lake'],
  ['Galle Fort', '24 km', 'A walled old town and UNESCO World Heritage Site', 'Galle Fort'],
];

export const directionsUrl = search => 'https://www.google.com/maps/dir/?' + new URLSearchParams({ api: '1', origin: `${geo.latitude},${geo.longitude}`, destination: search + ', Sri Lanka' });

export const faqs = [
  ['How do I book a room?', 'Press “Book on Booking.com”. Choose your dates there, see the current price and reserve. Rooms are booked on Booking.com only.'],
  ['Where is Calm Rest?', 'Calm Rest is in Midigama, Ahangama, on the south coast of Sri Lanka, between Weligama and Ahangama. Midigama Beach is a 6-minute walk away.'],
  ['Is Calm Rest good for remote work?', 'Yes. The house is quiet, and the Wi-Fi is fast, unlimited and free. Guests score it 10 out of 10 on Booking.com. You can also sit in the garden or on the covered terrace.'],
  ['What time are check-in and check-out?', 'Check-in is from 11:00 am until midnight and check-out is from 10:00 am to 11:00 am. If you will arrive after midnight, message us before you travel.'],
  ['How do I pay?', 'Calm Rest accepts cash only. Please bring enough cash for your stay.'],
  ['Do the rooms have air conditioning?', 'One room type has air conditioning and the budget room does not. Each room page shows which one you are looking at.'],
  ['Can I stay with children?', 'Yes, children are welcome. Tell us their ages on WhatsApp before you book and we will help you choose the right room.'],
];
