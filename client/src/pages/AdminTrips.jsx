import { useState, useEffect } from "react";
import API from "../services/api";

export default function AdminTrips() {
  const [trips, setTrips] = useState([]);
  const [form, setForm] = useState({
    startingPoint: "",
    destination: "",
    date: "",
    startTime: "",
    endTime: "",
    price: 0,
    seatsAvailable: 0,
    journeyType: "bus",
  });

  const fetchTrips = async () => {
    const res = await API.get("/trip");
    setTrips(res.data.data.trips);
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleAddTrip = async (e) => {
    e.preventDefault();
    try {
      await API.post("/trip", form);
      fetchTrips();
      setForm({
        startingPoint: "",
        destination: "",
        date: "",
        startTime: "",
        endTime: "",
        price: 0,
        seatsAvailable: 0,
        journeyType: "bus",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add trip");
    }
  };

  return (
    <div>
      <h2>Add Trip</h2>
      <form onSubmit={handleAddTrip}>
        <input
          placeholder="Starting Point"
          value={form.startingPoint}
          onChange={(e) => setForm({ ...form, startingPoint: e.target.value })}
        />
        <input
          placeholder="Destination"
          value={form.destination}
          onChange={(e) => setForm({ ...form, destination: e.target.value })}
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <input
          type="time"
          placeholder="Start Time"
          value={form.startTime}
          onChange={(e) => setForm({ ...form, startTime: e.target.value })}
        />
        <input
          type="time"
          placeholder="End Time"
          value={form.endTime}
          onChange={(e) => setForm({ ...form, endTime: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="number"
          placeholder="Seats Available"
          value={form.seatsAvailable}
          onChange={(e) => setForm({ ...form, seatsAvailable: e.target.value })}
        />
        <select
          value={form.journeyType}
          onChange={(e) => setForm({ ...form, journeyType: e.target.value })}
        >
          <option value="bus">Bus</option>
          <option value="train">Train</option>
          <option value="plane">Plane</option>
        </select>
        <button type="submit">Add Trip</button>
      </form>

      <h2>All Trips</h2>
      <ul>
        {trips.map((trip) => (
          <li key={trip._id}>
            {trip.startingPoint} → {trip.destination} | {trip.date} | {trip.journeyType} | Seats: {trip.seatsAvailable}
          </li>
        ))}
      </ul>
    </div>
  );
}
