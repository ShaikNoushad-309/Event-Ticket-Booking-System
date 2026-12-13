import Event from "../models/Events.js";
import Booking from "../models/Bookings.js";
import { fail } from "../utils/respond.js";

const CATEGORIES = ["Music", "Tech", "Comedy", "Sports", "Workshop"];
const REQUIRED_FIELDS = ["name", "venue", "category", "dateTime", "endDateTime", "ticketPrice", "totalSeats"];

const eventCodeFor = (name) => {
  const prefix = name
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 18)
    .toUpperCase();
  return `${prefix || "EVENT"}-${Date.now().toString(36).toUpperCase()}`;
};

const toEventPayload = (body) => ({
  ...(body.eventCode !== undefined && { eventCode: body.eventCode }),
  ...(body.name !== undefined && { name: body.name }),
  ...(body.venue !== undefined && { venue: body.venue }),
  ...(body.category !== undefined && { category: body.category }),
  ...(body.dateTime !== undefined && { dateTime: body.dateTime }),
  ...(body.startsAt !== undefined && { dateTime: body.startsAt }),
  ...(body.endDateTime !== undefined && { endDateTime: body.endDateTime }),
  ...(body.endsAt !== undefined && { endDateTime: body.endsAt }),
  ...(body.ticketPrice !== undefined && { ticketPrice: body.ticketPrice }),
  ...(body.minPrice !== undefined && { ticketPrice: body.minPrice }),
  ...(body.maxTicketPrice !== undefined && { maxTicketPrice: body.maxTicketPrice }),
  ...(body.maxPrice !== undefined && { maxTicketPrice: body.maxPrice }),
  ...(body.totalSeats !== undefined && { totalSeats: body.totalSeats }),
  ...(body.availableSeats !== undefined && { availableSeats: body.availableSeats }),
  ...(body.description !== undefined && { description: body.description }),
});

const validatePayload = (payload, isCreate = false) => {
  if (isCreate && REQUIRED_FIELDS.some((field) => payload[field] === undefined || payload[field] === "")) {
    return "All fields are required";
  }
  if (payload.category !== undefined && !CATEGORIES.includes(payload.category)) {
    return "Invalid category";
  }
  if (payload.dateTime !== undefined && Number.isNaN(new Date(payload.dateTime).getTime())) {
    return "Invalid start date";
  }
  if (payload.endDateTime !== undefined && Number.isNaN(new Date(payload.endDateTime).getTime())) {
    return "Invalid end date";
  }
  if (
    payload.dateTime !== undefined &&
    payload.endDateTime !== undefined &&
    new Date(payload.endDateTime) <= new Date(payload.dateTime)
  ) {
    return "End date must be after start date";
  }
  if (payload.ticketPrice !== undefined && Number(payload.ticketPrice) < 0) {
    return "Ticket price cannot be negative";
  }
  if (
    payload.maxTicketPrice !== undefined &&
    payload.ticketPrice !== undefined &&
    Number(payload.maxTicketPrice) < Number(payload.ticketPrice)
  ) {
    return "Maximum ticket price cannot be lower than minimum ticket price";
  }
  if (payload.totalSeats !== undefined && (!Number.isInteger(Number(payload.totalSeats)) || Number(payload.totalSeats) < 1)) {
    return "Total seats must be a positive integer";
  }
  if (
    payload.availableSeats !== undefined &&
    (!Number.isInteger(Number(payload.availableSeats)) || Number(payload.availableSeats) < 0)
  ) {
    return "Available seats must be a non-negative integer";
  }
  if (
    payload.totalSeats !== undefined &&
    payload.availableSeats !== undefined &&
    Number(payload.availableSeats) > Number(payload.totalSeats)
  ) {
    return "Available seats cannot exceed total seats";
  }
  return null;
};

const handleError = (res, error) => {
  if (error?.name === "CastError") {
    return fail(res, 400, "Invalid event id");
  }
  if (error?.name === "ValidationError") {
    return fail(res, 400, error.message);
  }
  if (error?.code === 11000) {
    return fail(res, 409, "Event code already exists");
  }
  return fail(res, 500, "Unable to process event");
};

export const createEvent = async (req, res) => {
  try {
    const payload = toEventPayload(req.body);
    const validationError = validatePayload(payload, true);
    if (validationError) return fail(res, 400, validationError);

    const event = await Event.create({
      ...payload,
      eventCode: payload.eventCode || eventCodeFor(payload.name),
      availableSeats: payload.availableSeats ?? Number(payload.totalSeats),
    });
    return res.status(201).json({ success: true, event, message: "Event created successfully" });
  } catch (error) {
    return handleError(res, error);
  }
};

export const getEvents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") {
      filter.category = String(req.query.category);
    }
    if (req.query.search) {
      const escaped = String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: escaped, $options: "i" } },
        { venue: { $regex: escaped, $options: "i" } },
      ];
    }
    if (req.query.from || req.query.to) {
      filter.dateTime = {};
      if (req.query.from) filter.dateTime.$gte = new Date(req.query.from);
      if (req.query.to) filter.dateTime.$lte = new Date(req.query.to);
    }
    if (req.query.minPrice) filter.ticketPrice = { $gte: Number(req.query.minPrice) };
    if (req.query.maxPrice) {
      filter.ticketPrice = { ...filter.ticketPrice, $lte: Number(req.query.maxPrice) };
    }
    if (req.query.hideSoldOut === "true") filter.availableSeats = { $gt: 0 };
    if (req.query.hideStarted === "true") filter.dateTime = { ...filter.dateTime, $gt: new Date() };

    const events = await Event.find(filter).sort({ dateTime: 1 });
    return res.status(200).json({ success: true, events });
  } catch {
    return fail(res, 500, "Unable to fetch events");
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return fail(res, 404, "Event not found");
    return res.status(200).json({ success: true, event });
  } catch (error) {
    return handleError(res, error);
  }
};

export const updateEvent = async (req, res) => {
  try {
    const updates = toEventPayload(req.body);
    if (!Object.keys(updates).length) return fail(res, 400, "Nothing to update");
    const validationError = validatePayload(updates);
    if (validationError) return fail(res, 400, validationError);

    const event = await Event.findById(req.params.id);
    if (!event) return fail(res, 404, "Event not found");

    const nextStart = updates.dateTime !== undefined ? new Date(updates.dateTime) : event.dateTime;
    const nextEnd = updates.endDateTime !== undefined ? new Date(updates.endDateTime) : event.endDateTime;
    if (nextEnd <= nextStart) {
      return fail(res, 400, "End date must be after start date");
    }

    const nextMinPrice = updates.ticketPrice !== undefined ? Number(updates.ticketPrice) : event.ticketPrice;
    const nextMaxPrice = updates.maxTicketPrice !== undefined
      ? Number(updates.maxTicketPrice)
      : event.maxTicketPrice;
    if (nextMaxPrice !== undefined && nextMaxPrice < nextMinPrice) {
      return fail(res, 400, "Maximum ticket price cannot be lower than minimum ticket price");
    }

    const nextTotalSeats = updates.totalSeats !== undefined ? Number(updates.totalSeats) : event.totalSeats;
    const nextAvailableSeats = updates.availableSeats !== undefined
      ? Number(updates.availableSeats)
      : event.availableSeats;
    const bookedSeats = event.totalSeats - event.availableSeats;
    if (nextTotalSeats < bookedSeats) {
      return fail(res, 400, "Total seats cannot be lower than booked seats");
    }
    if (nextAvailableSeats > nextTotalSeats) {
      return fail(res, 400, "Available seats cannot exceed total seats");
    }

    Object.assign(event, updates);
    if (updates.totalSeats !== undefined && updates.availableSeats === undefined) {
      event.availableSeats = nextTotalSeats - bookedSeats;
    }
    await event.save();
    return res.status(200).json({ success: true, event });
  } catch (error) {
    return handleError(res, error);
  }
};

export const deleteEvent = async (req, res) => {
  try {
    if (await Booking.exists({ event: req.params.id, status: "confirmed" })) {
      return fail(res, 409, "Event has active bookings");
    }
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return fail(res, 404, "Event not found");
    return res.status(200).json({ success: true, message: "Event deleted" });
  } catch (error) {
    return handleError(res, error);
  }
};
