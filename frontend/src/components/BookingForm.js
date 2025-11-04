import React, { useState } from "react";
import axios from "axios";


function BookingForm({ room, onClose }) {
  const [form, setForm] = useState({
    name: "",
    address: "",
    email: "",
    mobile: "",
    checkIn: "",
    checkOut: "",
    persons: 1,
  });

  const [errors, setErrors] = useState({});

  // handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // simple validation function
  const validateForm = () => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[0-9]{10}$/;

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!emailPattern.test(form.email))
      newErrors.email = "Invalid email address";

    if (!form.mobile.trim()) newErrors.mobile = "Mobile number is required";
    else if (!mobilePattern.test(form.mobile))
      newErrors.mobile = "Enter a 10-digit mobile number";

    if (!form.checkIn) newErrors.checkIn = "Check-in time is required";
    if (!form.checkOut) newErrors.checkOut = "Check-out time is required";
    if (form.checkIn && form.checkOut && form.checkIn > form.checkOut)
      newErrors.checkOut = "Check-out must be after check-in";

    if (form.persons < 1)
      newErrors.persons = "At least one person is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await axios.put(`http://localhost:5000/api/rooms/book/${room._id}`, form);
      alert("✅ Room booked successfully!");
      onClose();
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("❌ Booking failed. Please try again.");
    }
  };

  return (
    <div className="card mt-4 p-3 shadow-lg">
      <h4>Book Room #{room.roomNumber}</h4>
      <form onSubmit={handleSubmit}>
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="form-control mb-2"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <div className="text-danger">{errors.name}</div>}

        {/* Address */}
        <input
          type="text"
          name="address"
          placeholder="Address"
          className="form-control mb-2"
          value={form.address}
          onChange={handleChange}
        />
        {errors.address && <div className="text-danger">{errors.address}</div>}

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-2"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <div className="text-danger">{errors.email}</div>}

        {/* Mobile */}
        <input
          type="tel"
          name="mobile"
          placeholder="Mobile (10 digits)"
          className="form-control mb-2"
          value={form.mobile}
          onChange={handleChange}
        />
        {errors.mobile && <div className="text-danger">{errors.mobile}</div>}

        {/* Check-in */}
        <label>Check-In Time</label>
        <input
          type="datetime-local"
          name="checkIn"
          className="form-control mb-2"
          value={form.checkIn}
          onChange={handleChange}
        />
        {errors.checkIn && <div className="text-danger">{errors.checkIn}</div>}

        {/* Check-out */}
        <label>Check-Out Time</label>
        <input
          type="datetime-local"
          name="checkOut"
          className="form-control mb-2"
          value={form.checkOut}
          onChange={handleChange}
        />
        {errors.checkOut && <div className="text-danger">{errors.checkOut}</div>}

        {/* Persons */}
        <input
          type="number"
          name="persons"
          min="1"
          placeholder="Number of Persons"
          className="form-control mb-3"
          value={form.persons}
          onChange={handleChange}
        />
        {errors.persons && <div className="text-danger">{errors.persons}</div>}

        <div className="d-flex gap-2">
          <button className="btn btn-primary flex-grow-1">Book Now</button>
          <button
            type="button"
            className="btn btn-secondary flex-grow-1"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingForm;
