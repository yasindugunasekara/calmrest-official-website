import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { bookingHref } from "../../seo/booking.js";

export default function BookingPage() {
  const [params] = useSearchParams();
  const href = bookingHref(params.get("checkIn"), params.get("checkOut"));

  useEffect(() => {
    window.location.replace(href);
  }, [href]);

  return (
    <p className="p-8 text-center">
      <a className="underline" href={href} referrerPolicy="no-referrer">Continue to Booking.com</a>
    </p>
  );
}
