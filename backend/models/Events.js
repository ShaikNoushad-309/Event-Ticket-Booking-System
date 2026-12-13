import mongoose from "mongoose";

// MongoDB adds the unique ID (_id) automatically
const eventSchema = new mongoose.Schema({
  eventCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  venue: { type: String, required: true },
  category: { type: String, required: true, enum: ["concert", "conference", "sports", "theatre"] },
  dateTime: { type: Date, required: true },
  ticketPrice: { type: Number, required: true, min: 0 },
  availableSeats: { type: Number, required: true, min: 0 },
}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);

export default Event;