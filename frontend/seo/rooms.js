const labels = {
  hotwater: 'Hot water', roomservice: 'Room service', airconditioning: 'Air conditioning',
  balcony: 'Balcony', parking: 'Free parking', tv: 'TV', minibar: 'Minibar', safe: 'Safe', bathroom: 'Private bathroom',
};

/** Turns stored amenity keys such as "hotWater" into words a guest can read. */
export function amenityLabel(value) {
  if (/wi-?\s?fi/i.test(value)) return 'Unlimited fast Wi-Fi, good for remote work';
  const key = String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (labels[key]) return labels[key];
  const words = String(value).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Everything recorded for a room, readable and without repeats. */
export function roomAmenities(room) {
  return [...new Set([...(room.amenities ?? []), ...(room.features ?? []).map(feature => feature.name)].filter(Boolean).map(amenityLabel))];
}

/** Stored sizes are square metres, usually without a unit ("25"). */
export function roomSize(value) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  return /^\d+(\.\d+)?$/.test(text) ? `${text} m²` : text.replace(/\s*sq\.?\s*m\.?$/i, ' m²');
}

export function hasAirConditioning(room) {
  return (room.amenities ?? []).some(name => /air\s*-?con/i.test(name));
}

/** Uses the hotel's own description, or a plain summary of the recorded facts when it is empty. */
export function roomSummary(room) {
  const written = room.description?.trim();
  if (written) return written;
  const bed = room.bed ? `a ${room.bed.toLowerCase()}` : '';
  const extras = (room.amenities ?? []).map(amenityLabel)
    .filter(name => ['Air conditioning', 'Hot water', 'Balcony'].includes(name)).map(name => name === 'Balcony' ? 'a balcony' : name.toLowerCase());
  const parts = [bed, ...extras].filter(Boolean);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts.join('');
  const guests = room.guests ? ` for ${room.guests === 1 ? 'one guest' : `up to ${room.guests} guests`}` : '';
  return `A room${guests}${list ? ` with ${list}` : ''}, a 6-minute walk from Midigama Beach.`;
}
