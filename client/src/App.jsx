import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminTrips from "./pages/AdminTrips";
import UserTrips from "./pages/UserTrips";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin/trips" element={<AdminTrips />} />
        <Route path="/user/trips" element={<UserTrips />} />
      </Routes>
    </Router>
  );
}

export default App;
