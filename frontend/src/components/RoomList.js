import React, { useState, useEffect } from "react";
import axios from "axios";
import BookingForm from "./BookingForm";

function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/rooms").then(res => setRooms(res.data));
  }, []);

  return (
    <div>
      <div className="row">
        {rooms.map(room => (
          <div key={room._id} className="col-md-3 mb-3">
            <div className={`card ${room.booked ? "bg-danger" : "bg-success"} text-white`}>
              <div className="card-body text-center">
                <h5>Room #{room.roomNumber}</h5>
                <p>Status: {room.booked ? "Booked" : "Available"}</p>
                {!room.booked && (
                  <button
                    className="btn btn-light"
                    onClick={() => setSelectedRoom(room)}
                  >
                    Book Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedRoom && (
        <BookingForm room={selectedRoom} onClose={() => setSelectedRoom(null)} />
      )}
    
    </div>
  );
}


export default RoomList;
