import React, { useState } from "react";
import "./Settings.css";

export default function Settings() {
  const [active, setActive] = useState("clinic");

  return (
    <div className="settings-page">
      <h1>Settings</h1>
      <p className="subtitle">Manage system configuration and preferences</p>

      <div className="settings-layout">
        {/* SIDEBAR */}
        <div className="settings-sidebar">
          <button className={active === "clinic" ? "active" : ""} onClick={() => setActive("clinic")}>Clinic Information</button>
          <button className={active === "hours" ? "active" : ""} onClick={() => setActive("hours")}>Operating Hours</button>
          <button className={active === "staff" ? "active" : ""} onClick={() => setActive("staff")}>Staff Accounts</button>
          <button className={active === "roles" ? "active" : ""} onClick={() => setActive("roles")}>Roles & Permissions</button>
          <button className={active === "notifications" ? "active" : ""} onClick={() => setActive("notifications")}>Notification Settings</button>
        </div>

        {/* CONTENT */}
        <div className="settings-content">
          {active === "clinic" && <ClinicInfo />}
          {active === "hours" && <OperatingHours />}
          {active === "staff" && <StaffAccounts />}
          {active === "roles" && <RolesPermissions />}
          {active === "notifications" && <Notifications />}
        </div>
      </div>
    </div>
  );
}

/* ---------- SECTIONS ---------- */

function ClinicInfo() {
  return (
    <div className="card">
      <h2>Clinic Information</h2>

      <div className="form-grid">
        <div>
          <label>Clinic Name</label>
          <input defaultValue="DentaCare Clinic" />
        </div>
        <div>
          <label>Phone Number</label>
          <input defaultValue="(555) 000-0000" />
        </div>
        <div>
          <label>Email</label>
          <input defaultValue="info@dentacare.com" />
        </div>
        <div>
          <label>Website</label>
          <input defaultValue="www.dentacare.com" />
        </div>
        <div className="full">
          <label>Address</label>
          <input defaultValue="123 Medical Center Dr., City, State 12345" />
        </div>
      </div>

      <button className="btn-primary">Save Changes</button>
    </div>
  );
}

function OperatingHours() {
  const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

  return (
    <div className="card">
      <h2>Operating Hours</h2>

      {days.map(day => (
        <div className="hours-row" key={day}>
          <span>{day}</span>
          <input type="time" defaultValue="09:00" />
          <span>to</span>
          <input type="time" defaultValue="17:00" />
          <label className="checkbox">
            <input type="checkbox" /> Closed
          </label>
        </div>
      ))}

      <button className="btn-primary">Save Changes</button>
    </div>
  );
}

function StaffAccounts() {
  const staff = [
    { name: "Dr. Sarah Smith", email: "sarah@dentacare.com", role: "Dentist" },
    { name: "Dr. Michael Johnson", email: "michael@dentacare.com", role: "Dentist" },
    { name: "Admin User", email: "admin@dentacare.com", role: "Administrator" },
  ];

  return (
    <div className="card">
      <div className="header-row">
        <h2>Staff Accounts</h2>
        <button className="btn-primary">Add Account</button>
      </div>

      {staff.map((s, i) => (
        <div className="staff-row" key={i}>
          <div>
            <strong>{s.name}</strong>
            <div className="muted">{s.email}</div>
          </div>
          <div className="staff-actions">
            <span className="pill">{s.role}</span>
            <span className="pill success">Active</span>
            <button className="link">Edit</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function RolesPermissions() {
  const roles = ["Administrator", "Dentist", "Receptionist", "Nurse"];

  return (
    <div className="card">
      <h2>Roles & Permissions</h2>

      {roles.map(role => (
        <div className="role-card" key={role}>
          <div className="role-header">
            <strong>{role}</strong>
            <button className="link">Edit</button>
          </div>

          <div className="permissions">
            <label><input type="checkbox" defaultChecked /> View Appointments</label>
            <label><input type="checkbox" /> Manage Staff</label>
            <label><input type="checkbox" defaultChecked /> Edit Appointments</label>
            <label><input type="checkbox" defaultChecked /> View Reports</label>
          </div>
        </div>
      ))}
    </div>
  );
}

function Notifications() {
  return (
    <div className="card">
      <h2>Notification Settings</h2>

      <div className="toggle-row">
        <div>
          <strong>Appointment Reminders (SMS)</strong>
          <p>Send SMS reminders 24 hours before appointment</p>
        </div>
        <input type="checkbox" defaultChecked />
      </div>

      <div className="toggle-row">
        <div>
          <strong>Email Notifications</strong>
          <p>Send email confirmations and reminders</p>
        </div>
        <input type="checkbox" defaultChecked />
      </div>

      <div className="toggle-row">
        <div>
          <strong>Low Stock Alerts</strong>
          <p>Notify when inventory items are low</p>
        </div>
        <input type="checkbox" defaultChecked />
      </div>
    </div>
  );
}
