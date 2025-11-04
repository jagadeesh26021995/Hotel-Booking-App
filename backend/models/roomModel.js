import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: String,
  address: String,
  email: String,
  mobile: String,
  checkIn: String,
  checkOut: String,
  persons: Number
});

const roomSchema = new mongoose.Schema({
  roomNumber: Number,
  booked: { type: Boolean, default: false },
  bookingDetails: { type: bookingSchema, default: null }
});

export default mongoose.model("Room", roomSchema);
