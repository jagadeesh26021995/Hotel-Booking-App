import React from "react";
import RoomList from "./components/RoomList";
import "bootstrap/dist/css/bootstrap.min.css";
import BookingForm from "./components/BookingForm";

function App() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🏨 Hotel Room Booking Admin Panel</h2>
      <RoomList />
    </div>
  );
}

export default App;
