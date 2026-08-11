import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import BookingForm from "./BookingForm";
import AppointmentList from "./AppointmentList";

function App() {
  const [appointments, setAppointments] = useState(() => {
    return JSON.parse(localStorage.getItem("clinic_data")) || [];
  });

  useEffect(() => {
    localStorage.setItem("clinic_data", JSON.stringify(appointments));
  }, [appointments]);

  const addAppointment = (newApp) => {
    setAppointments([
      ...appointments,
      { ...newApp, date: new Date().toLocaleDateString() },
    ]);
  };

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-primary mb-4 p-3">
        <span className="navbar-brand">Smart Clinic System</span>
      </nav>
      <div className="container">
        <BookingForm onAddAppointment={addAppointment} />
        <AppointmentList appointments={appointments} />
      </div>
    </div>
  );
}

export default App;
