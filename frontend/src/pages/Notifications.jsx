import React from "react";
import { Bell } from "lucide-react";
import "./Notifications.css";

const Notifications = () => {
  const notifications = [
    { id: 1, text: "New appointment booked", time: "2 min ago" },
    { id: 2, text: "Patient John Doe updated profile", time: "1 hour ago" },
    { id: 3, text: "Payment received", time: "Yesterday" },
  ];

  return (
    <div className="page">
      <h2 className="page-title">
        <Bell size={22} /> Notifications
      </h2>

      <div className="notification-list">
        {notifications.map((n) => (
          <div key={n.id} className="notification-item">
            <p>{n.text}</p>
            <span>{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
