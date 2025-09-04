const express = require("express");
const tripController = require("../controller/tripController");
const authController = require("../controller/authController");

const router = express.Router();

router
  .route("/")
  .get(tripController.getAllTrips)
  .post(authController.protect, authController.restrictTo("admin"), tripController.createTrip);

module.exports = router;
