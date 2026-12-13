import Event from "../models/Events.js"               // createEvent T2
import Booking from "../models/Bookings.js"                // deleteEvent T1
import {fail} from "../utils/respond.js"; // createEvent T1

const FIELDS = ["eventCode", "name", "venue", "category", "dateTime", "ticketPrice", "availableSeats"]; // createEvent T1
const pick = (body) => Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]])); // createEvent T2

export const createEvent = async (req, res) => {
  try { // createEvent T3
    // createEvent T1: missing fields
    if (FIELDS.some((f) => req.body[f] === undefined || req.body[f] === "")) {
      return fail(res, 400, "All fields are required");
    }
        // createEvent T2: save only allowed fields
    const event = await Event.create(pick(req.body));
    console.log("Event created: ", event);
    res.status(201).json({ success: true, event,message: "Event created successfully" }); // createEvent T3
  } catch (err) { // createEvent T3
    // handleError(res, err);
    return res.status(500).json({ success: false, message: `Error while creating event: ${err.message}` });
  }
};

export const getEvents = async (req, res) => {
  try { // getEvents T3
    // getEvents T2: filter by category
    const filter = req.query.category ? { category: String(req.query.category) } : {};
    // getEvents T1: all events, earliest first
    const events = await Event.find(filter).sort({ dateTime: 1 });
    res.status(200).json({ success: true, events });
  } catch (err) { // getEvents T3
    // handleError(res, err);
    return res.status(500).json({ success: false, message: `Error while fetching events: ${err.message}` });
  }
};

export const getEventById = async (req, res) => {
  try { // getEventById T3
    const event = await Event.findById(req.params.id);    // getEventById T1
    if (!event) return fail(res, 404, "Event not found"); // getEventById T1
    res.status(200).json({ success: true, event });       // getEventById T2
  } catch (err) { // getEventById T3 (T4 is in respond.js)
    // handleError(res, err);
    return res.status(500).json({ success: false, message: `Error while fetching event by id: ${err.message}` });
  }
};

export const updateEvent = async (req, res) => {
  try { // updateEvent T4
    // updateEvent T1: nothing to update
    const updates = pick(req.body);
    if (!Object.keys(updates).length) return fail(res, 400, "Nothing to update");

    // updateEvent T2: not found
    const event = await Event.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!event) return fail(res, 404, "Event not found");

    res.status(200).json({ success: true, event }); // updateEvent T3
  } catch (err) { // updateEvent T4
    // handleError(res, err);
    return res.status(500).json({ success: false, message: `Error while updating event: ${err.message}` });
  }
};

export const deleteEvent = async (req, res) => {
  try { // deleteEvent T4
    // deleteEvent T1: confirmed bookings exist
    if (await Booking.exists({ event: req.params.id, status: "confirmed" })) {
      return fail(res, 409, "Event has active bookings");
    }
    // deleteEvent T2: not found
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return fail(res, 404, "Event not found");

    res.status(200).json({ success: true, message: "Event deleted" }); // deleteEvent T3
  } catch (err) { // deleteEvent T4
    // handleError(res, err);
    return res.status(500).json({ success: false, message: `Error while deleting event: ${err.message}` });
  }
};

