import React from "react";

const AppointmentList = ({ appointments }) => (
  <div className="mt-4">
    <h3 className="text-secondary">Current Appointments:</h3>
    <ul className="list-group shadow">
      {appointments.map((app, index) => (
        <li
          key={index}
          className="list-group-item d-flex justify-content-between"
        >
          <span>
            <strong>{app.patientName}</strong> ({app.doctor})
          </span>
          <span className="text-muted">{app.date}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default AppointmentList;
