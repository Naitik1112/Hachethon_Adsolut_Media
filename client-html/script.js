const API_URL = "http://localhost:3000/api";

let token = "";
let userRole = "";

// --- Elements ---
const authSection = document.getElementById("auth-section");
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const adminSection = document.getElementById("admin-section");
const tripNameInput = document.getElementById("trip-name");
const tripPriceInput = document.getElementById("trip-price");
const addTripBtn = document.getElementById("add-trip-btn");

const tripsSection = document.getElementById("trips-section");
const tripList = document.getElementById("trip-list");

const bookingsSection = document.getElementById("bookings-section");
const bookingList = document.getElementById("booking-list");

// --- Helper ---
function showSections() {
  authSection.style.display = "none";
  tripsSection.style.display = "block";
  bookingsSection.style.display = "block";
  if (userRole === "admin") adminSection.style.display = "block";
}

// --- Auth ---
loginBtn.addEventListener("click", async () => {
  const username = usernameInput.value;
  const password = passwordInput.value;

  // const res = await fetch(`${API_URL}/auth/login`, {
  //   method: "POST",
  //   headers: {"Content-Type": "application/json"},
  //   body: JSON.stringify({ username, password })
  // });

  const res  = {
    "user" : "naiti",
    "password"  : "123"
  }
  const data = await res.json();
  if (res.ok) {
    token = data.token;
    userRole = data.user.role; // assuming backend returns role
    showSections();
    fetchTrips();
    if(userRole !== "admin") fetchBookings();
  } else {
    alert(data.message || "Login failed");
  }
});

signupBtn.addEventListener("click", async () => {
  const username = usernameInput.value;
  const password = passwordInput.value;

  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();
  if (res.ok) {
    alert("Signup successful! Please login.");
  } else {
    alert(data.message || "Signup failed");
  }
});

// --- Admin: Add Trip ---
addTripBtn.addEventListener("click", async () => {
  const name = tripNameInput.value;
  const price = tripPriceInput.value;

  const res = await fetch(`${API_URL}/trip`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ name, price })
  });
  const data = await res.json();
  if (res.ok) {
    alert("Trip added!");
    fetchTrips();
  } else {
    alert(data.message || "Error adding trip");
  }
});

// --- Fetch Trips ---
async function fetchTrips() {
  const res = await fetch(`${API_URL}/trip`);
  const trips = await res.json();
  tripList.innerHTML = "";
  trips.forEach(trip => {
    const div = document.createElement("div");
    div.textContent = `${trip.name} - ₹${trip.price}`;
    if(userRole !== "admin") {
      const bookBtn = document.createElement("button");
      bookBtn.textContent = "Book";
      bookBtn.addEventListener("click", () => bookTrip(trip._id));
      div.appendChild(bookBtn);
    }
    tripList.appendChild(div);
  });
}

// --- Fetch Bookings ---
async function fetchBookings() {
  const res = await fetch(`${API_URL}/booking/myBookings`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const bookings = await res.json();
  bookingList.innerHTML = "";
  bookings.forEach(b => {
    const div = document.createElement("div");
    div.textContent = `${b.trip.name} - ${b.status}`;
    bookingList.appendChild(div);
  });
}

// --- Book a Trip ---
async function bookTrip(tripId) {
  const res = await fetch(`${API_URL}/booking`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ tripId })
  });
  const data = await res.json();
  if(res.ok){
    alert("Booking successful!");
    fetchBookings();
  } else {
    alert(data.message || "Booking failed");
  }
}
