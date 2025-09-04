const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
  startingPoint: {
    type: String,
    required: [true, "Trip must have a starting point"]
  },
  destination: {
    type: String,
    required: [true, "Trip must have a destination"]
  },
  date: {
    type: Date,
    required: [true, "Trip must have a date"]
  },
  startTime: {
    type: String,
    required: [true, "Trip must have a start time"]
  },
  endTime: {
    type: String,
    required: [true, "Trip must have an end time"]
  },
  price: {
    type: Number,
    required: [true, "Trip must have a price"]
  },
  seatsAvailable: {
    type: Number,
    required: [true, "Trip must have available seats"]
  },
  journeyType: {
    type: String,
    enum: ["bus", "train", "plane"],
    required: [true, "Trip must have a journey type"]
  }
});

const Trip = mongoose.model("Trip", tripSchema);
module.exports = Trip;
