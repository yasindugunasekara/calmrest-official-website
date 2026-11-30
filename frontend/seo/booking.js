export const bookingUrl = 'https://www.booking.com/hotel/lk/the-calm-rest.html';

function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function bookingHref(checkIn, checkOut) {
  if (!isDate(checkIn) || !isDate(checkOut) || checkOut <= checkIn) return bookingUrl;
  const dates = new URLSearchParams({ checkin: checkIn, checkout: checkOut });
  return bookingUrl + '?' + dates;
}
