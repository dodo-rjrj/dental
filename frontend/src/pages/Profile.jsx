import React from "react";
import { User } from "lucide-react";
import "./Profile.css";

const Profile = () => {
  return (
    <div className="page">
      <h2 className="page-title">
        <User size={22} /> Profile
      </h2>

      <div className="profile-card">
        <div className="profile-avatar"></div>

        <div className="profile-info">
          <p><strong>Name:</strong> Dr. Admin</p>
          <p><strong>Email:</strong> admin@clinic.com</p>
          <p><strong>Clinic:</strong> Smile Dental</p>
        </div>

        <button className="edit-btn">Edit Profile</button>
      </div>
    </div>
  );
};

export default Profile;
