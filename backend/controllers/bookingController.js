import Booking from "../models/Bookings.js";
import Event from "../models/Events.js";
import { fail } from "../utils/respond.js";

const handleError = (res, error) => {
  if (error?.name === "CastError") {
    return fail(res, 400, "Invalid id");
  }
  return fail(res, 500, "Unable to process booking");
};

export const createBooking = async (req, res) => {
  try {
    const { eventId, quantity } = req.body;
    if (!eventId || quantity === undefined) {
      return fail(res, 400, "eventId and quantity are required");
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return fail(res, 400, "Quantity must be a positive integer");
    }

    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        availableSeats: { $gte: quantity },
        dateTime: { $gt: new Date() },
      },
      { $inc: { availableSeats: -quantity } },
      { new: true },
    );
    if (!event) {
      if (!(await Event.findById(eventId))) {
        return fail(res, 404, "Event not found");
      }
      return fail(res, 409, "Not enough seats or event has started");
    }

    try {
      const booking = await Booking.create({
        user: req.user.userId,
        event: eventId,
        quantity,
        totalAmount: event.ticketPrice * quantity,
      });
      return res.status(201).json({ success: true, booking });
    } catch (error) {
      await Event.updateOne({ _id: eventId }, { $inc: { availableSeats: quantity } });
      throw error;
    }
  } catch (error) {
    return handleError(res, error);
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.userId })
      .populate("event")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, bookings });
  } catch {
    return fail(res, 500, "Unable to fetch bookings");
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.userId,
      status: "confirmed",
    }).populate("event");

    if (!booking) {
      return fail(res, 404, "Active booking not found");
    }
    if (!booking.event || new Date(booking.event.dateTime) <= new Date()) {
      return fail(res, 409, "Booking can no longer be cancelled");
    }

    booking.status = "cancelled";
    await booking.save();
    try {
      await Event.updateOne(
        { _id: booking.event._id },
        { $inc: { availableSeats: booking.quantity } },
      );
    } catch (error) {
      booking.status = "confirmed";
      await booking.save();
      throw error;
    }

    return res.status(200).json({ success: true, booking });
  } catch (error) {
    return handleError(res, error);
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const filter = req.query.eventId ? { event: String(req.query.eventId) } : {};
    const bookings = await Booking.find(filter)
      .populate("user", "name email")
      .populate("event")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, bookings });
  } catch {
    return fail(res, 500, "Unable to fetch bookings");
  }
};
