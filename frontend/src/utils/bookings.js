import { formatEventDate } from "./events";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const toBookingView = (booking) => {
  const event = booking.event;
  return {
    id: booking._id,
    eventName: event?.name || "Event unavailable",
    venue: event?.venue || "Venue unavailable",
    dateLabel: formatEventDate(event?.dateTime),
    tickets: booking.quantity,
    amountLabel: currency.format(booking.totalAmount),
    status: booking.status,
    cancellable: booking.status === "confirmed" && event && new Date(event.dateTime) > new Date(),
  };
};
