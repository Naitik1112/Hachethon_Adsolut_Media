const path = require("path");
const express = require("express");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const AppError = require("./utils/appError");
const authRouter = require("./routes/authRoutes");
const tripRouter = require("./routes/tripRoutes");
const bookingRouter = require("./routes/bookingRoutes");

const app = express();

// Allow all origins
app.use(cors());
app.options("*", cors()); // handle preflight requests

app.use(cookieParser());

// 1) MIDDLEWARES
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(express.json());

// 3) ROUTES
app.use("/api/auth", authRouter);
app.use("/api/trip", tripRouter);
app.use("/api/booking", bookingRouter);

// 4) 404 Handler
app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

module.exports = app;
