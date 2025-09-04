const Booking = require("../models/bookingModel");
const Trip = require("../models/tripModel");

// Create a booking
exports.createBooking = async (req, res) => {
  try {
    const { trip: tripId } = req.body;

    const trip = await Trip.findById(tripId);
    if (!trip) {
      return res.status(404).json({ status: "fail", message: "Trip not found" });
    }

    if (trip.seatsAvailable <= 0) {
      return res.status(400).json({ status: "fail", message: "No seats available" });
    }

    const booking = await Booking.create({ trip: tripId, user: req.user._id });
    trip.seatsAvailable -= 1;
    await trip.save();

    res.status(201).json({ status: "success", data: { booking } });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

// Get bookings of logged-in user
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id });
    res.status(200).json({ status: "success", results: bookings.length, data: { bookings } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Get all bookings (admin only)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json({ status: "success", results: bookings.length, data: { bookings } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
