const express = require("express");
const bookingController = require("../controller/bookingController");
const authController = require("../controller/authController");

const router = express.Router();

router.use(authController.protect);

router.post("/", bookingController.createBooking);
router.get("/myBookings", bookingController.getMyBookings);

// admin only
router.get("/", authController.restrictTo("admin"), bookingController.getAllBookings);

module.exports = router;
