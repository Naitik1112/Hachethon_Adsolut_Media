const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  trip: {
    type: mongoose.Schema.ObjectId,
    ref: "Trip",
    required: true
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true
  },
  bookedAt: {
    type: Date,
    default: Date.now
  }
});

// Populate trip & user details when fetching bookings
bookingSchema.pre(/^find/, function (next) {
  this.populate("trip").populate("user", "name email");
  next();
});

const Booking = mongoose.model("Booking", bookingSchema);
module.exports = Booking;
