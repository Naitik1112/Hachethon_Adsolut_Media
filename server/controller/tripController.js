const Trip = require("../models/tripModel");

// Get all trips
exports.getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find();
    res.status(200).json({ status: "success", results: trips.length, data: { trips } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Create a trip
exports.createTrip = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.status(201).json({ status: "success", data: { trip } });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};
