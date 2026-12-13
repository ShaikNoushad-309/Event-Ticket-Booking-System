import Booking from "../models/Bookings.js"          // createBooking T3
import Event from "../models/Events.js";                  // createBooking T3
import { fail } from "../utils/respond.js"; // createBooking T1

export const createBooking = async (req, res) => {

    console.log("In createBooking controller");

    try { // createBooking T6
        const { eventId, quantity } = req.body;

        // createBooking T1: missing fields
        if (!eventId || quantity === undefined) return fail(res, 400, "eventId and quantity are required");

        // createBooking T2: invalid quantity
        if (!Number.isInteger(quantity) || quantity < 1) return fail(res, 400, "Quantity must be a positive integer");

        // createBooking T3: reserve seats in one step
        const event = await Event.findOneAndUpdate(
            { _id: eventId, availableSeats: { $gte: quantity }, dateTime: { $gt: new Date() } },
            { $inc: { availableSeats: -quantity } },
            { new: true }
        );
        if (!event) {
            // createBooking T4: event not found
            if (!(await Event.findById(eventId))) return fail(res, 404, "Event not found");
            return fail(res, 409, "Not enough seats or event is over"); // createBooking T3
        }

        let booking;
        try { // createBooking T7
            // createBooking T5: save booking

             console.log("creating booking record");

            booking = await Booking.create({
                user: req.user.userId, event: eventId, quantity, totalAmount: event.ticketPrice * quantity,
            });
            console.log("Booking created: ", booking);
        } catch (err) { // createBooking T7: give the seats back
            await Event.updateOne({ _id: eventId }, { $inc: { availableSeats: quantity } });
            throw err;
        }
        res.status(201).json({ success: true, booking }); // createBooking T5
    } catch (err) { // createBooking T6
        // handleError(res, err);
       return res.status(500).json({ success: false, message: `Error while creating booking: ${err.message}` });

    }
};

export const getMyBookings = async (req, res) => {
    try { // getMyBookings T2
        // getMyBookings T1
        const bookings = await Booking.find({ user: req.user.userId }).populate("event").sort({ createdAt: -1 });
        res.status(200).json({ success: true, bookings });
    } catch (err) { // getMyBookings T2
        // handleError(res, err);
        return res.status(500).json({ success: false, message: `Error while fetching my bookings: ${err.message}` });
    }
};

export const cancelBooking = async (req, res) => {
    try { // cancelBooking T3
        // cancelBooking T1: only your own confirmed booking

          console.log("In cancelBooking controller");

        const booking = await Booking.findOneAndUpdate(
            // Rceives booking records unique id from req.params.id
            { _id: req.params.id, user: req.user.userId, status: "confirmed" },
            { status: "cancelled" },
            { new: true }
        );
        if (!booking) return fail(res, 404, "Active booking not found");

          console.log("Updated booking status to cancelled: ", booking );

        // cancelBooking T2: release seats
        await Event.updateOne({ _id: booking.event }, { $inc: { availableSeats: booking.quantity } });
          console.log("Released seats back to event: ", booking.event, " Quantity: ", booking.quantity);
        res.status(200).json({ success: true, booking });
    } catch (err) { // cancelBooking T3
        // handleError(res, err);
        return res.status(500).json({ success: false, message: `Error while cancelling booking: ${err.message}` });
    }
};

export const getAllBookings = async (req, res) => {
    try { // getAllBookings T3
        // getAllBookings T2: filter by event

          console.log("In getAllBookings controller");

        const filter = req.query.eventId ? { event: String(req.query.eventId) } : {};
        // getAllBookings T1
        const bookings = await Booking.find(filter)
            .populate("user", "name email").populate("event").sort({ createdAt: -1 });
        res.status(200).json({ success: true, bookings });
    } catch (err) { // getAllBookings T3
        // handleError(res, err);
        return res.status(500).json({ success: false, message: `Error while fetching all bookings: ${err.message}` });
    }
};
 // add each as you build it