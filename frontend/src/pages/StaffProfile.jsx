import React from 'react';
import './Staff.css';

const StaffProfile = ({ staff, onBack }) => {
  return (
    <div className="page-content">
      <button className="link-back" onClick={onBack}>
        ← Back to Staff
      </button>

      <h1>Staff Profile</h1>

      <div className="profile-grid">
        <div className="card profile-card">
          <img src={staff.image} alt={staff.name} className="profile-avatar" />
          <h2>{staff.name}</h2>
          <p>{staff.specialty}</p>
          <span className="badge badge-success">{staff.status}</span>
        </div>

        <div className="card">
          <h3>Schedule & Statistics</h3>
          <p><strong>Work Schedule</strong><br />{staff.schedule}</p>
          <p><strong>Current Patient Load</strong><br />{staff.patientLoad}</p>
          <p><strong>Total Appointments</strong><br />{staff.appointments}</p>
        </div>

        <div className="card">
          <h3>Services Offered</h3>
          {staff.services.map((s, i) => (
            <div key={i} className="service-pill">{s}</div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Recent Appointments</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Patient</th>
              <th>Service</th>
              <th>Duration</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025-12-02</td>
              <td>John Doe</td>
              <td>Cleaning</td>
              <td>30 min</td>
              <td><span className="badge badge-info">Completed</span></td>
            </tr>
            <tr>
              <td>2025-12-01</td>
              <td>Jane Wilson</td>
              <td>Checkup</td>
              <td>20 min</td>
              <td><span className="badge badge-info">Completed</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffProfile;
