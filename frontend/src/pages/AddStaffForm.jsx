import React from 'react';
import './staff.css';

const AddStaffForm = ({ onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add Staff Member</h2>

        <input placeholder="Full Name" />
        <input placeholder="Specialty" />
        <input placeholder="Image URL" />
        <input placeholder="Work Schedule" />
        <input placeholder="Services (comma separated)" />

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary">Add Doctor</button>
        </div>
      </div>
    </div>
  );
};

export default AddStaffForm;
