import React, { useState } from "react";

const BookingForm = ({ onAddAppointment }) => {
  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    doctor: "",
    date: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddAppointment(formData);

    setFormData({ patientName: "", phone: "", doctor: "", date: "" });
  };

  return (
    <div className="card shadow border-0 p-4 mb-5">
      <h2 className="text-center mb-4 text-primary">Book New Appointment</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-bold">Patient Name:</label>
          <input
            type="text"
            className="form-control"
            required
            value={formData.patientName}
            onChange={(e) =>
              setFormData({ ...formData, patientName: e.target.value })
            }
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Phone:</label>
          <input
            type="tel"
            className="form-control"
            required
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Doctor:</label>
          <select
            className="form-select"
            required
            value={formData.doctor}
            onChange={(e) =>
              setFormData({ ...formData, doctor: e.target.value })
            }
          >
            <option value="">Select Doctor</option>
            <option value="Dr. Ahmed">Dr. Ahmed</option>
            <option value="Dr. Sara">Dr. Sara</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Confirm
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
