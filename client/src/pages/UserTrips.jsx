import { useState, useEffect } from "react";
import API from "../services/api";

export default function UserTrips() {
  const [trips, setTrips] = useState([]);
  const [myBookings, setMyBookings] = useState([]);

  const fetchTrips = async () => {
    const res = await API.get("/trip");
    setTrips(res.data.data.trips);
  };

  const fetchBookings = async () => {
    const res = await API.get("/booking/myBookings");
    setMyBookings(res.data.data.bookings);
  };

  useEffect(() => {
    fetchTrips();
    fetchBookings();
  }, []);

  const handleBooking = async (tripId) => {
    try {
      await API.post("/booking", { trip: tripId });
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to book trip");
    }
  };

  return (
    <div>
      <h2>All Trips</h2>
      <ul>
        {trips.map((trip) => (
          <li key={trip._id}>
            {trip.startingPoint} → {trip.destination} | {trip.date} | {trip.journeyType} | Seats: {trip.seatsAvailable}
            <button onClick={() => handleBooking(trip._id)}>Book</button>
          </li>
        ))}
      </ul>

      <h2>My Bookings</h2>
      <ul>
        {myBookings.map((b) => (
          <li key={b._id}>
            {b.trip.startingPoint} → {b.trip.destination} | {b.trip.date} | {b.trip.journeyType}
          </li>
        ))}
      </ul>
    </div>
  );
}
