const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const toLocalInputValue = (value) => {
  if (!value) return "";
  const date = new Date(value);
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

export const formatEventDate = (value) => {
  if (!value) return "Date unavailable";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

export const getEventStatus = (event) => {
  if (new Date(event.dateTime) <= new Date()) return "started";
  if (event.availableSeats <= 0) return "sold";
  if (event.availableSeats / event.totalSeats <= 0.2) return "few";
  return "available";
};

export const toEventView = (event) => {
  const totalSeats = Number(event.totalSeats);
  const availableSeats = Number(event.availableSeats);
  const minPrice = Number(event.ticketPrice);
  const maxPrice = Number(event.maxTicketPrice);
  const priceLabel = maxPrice > minPrice
    ? `${currency.format(minPrice)} – ${currency.format(maxPrice)}`
    : currency.format(minPrice);

  return {
    ...event,
    id: event._id,
    startsAt: toLocalInputValue(event.dateTime),
    endsAt: toLocalInputValue(event.endDateTime),
    totalSeats,
    availableSeats,
    bookedSeats: Math.max(0, totalSeats - availableSeats),
    minPrice,
    maxPrice: maxPrice || minPrice,
    dateLabel: formatEventDate(event.dateTime),
    priceLabel,
    status: getEventStatus(event),
  };
};

export const eventFormToPayload = (values) => ({
  name: values.name.trim(),
  venue: values.venue.trim(),
  category: values.category,
  startsAt: values.startsAt,
  endsAt: values.endsAt,
  totalSeats: Number(values.totalSeats),
  minPrice: Number(values.minPrice),
  maxPrice: Number(values.maxPrice),
  description: values.description?.trim() || "",
});
