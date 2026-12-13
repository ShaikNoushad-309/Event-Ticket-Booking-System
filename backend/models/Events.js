import mongoose from "mongoose";

// MongoDB adds the unique ID (_id) automatically
const eventSchema = new mongoose.Schema({
  eventCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  venue: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ["Music", "Tech", "Comedy", "Sports", "Workshop"],
  },
  dateTime: { type: Date, required: true },
  endDateTime: { type: Date, required: true },
  ticketPrice: { type: Number, required: true, min: 0 },
  maxTicketPrice: { type: Number, min: 0 },
  totalSeats: { type: Number, required: true, min: 1 },
  availableSeats: { type: Number, required: true, min: 0 },
  description: { type: String, trim: true, default: "" },
}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);

export default Event;