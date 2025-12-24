import React, { useState } from 'react';
import { Plus, Eye, X } from 'lucide-react';
import StaffProfile from './StaffProfile';
import './Staff.css';

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const Staff = () => {
  const [staffList, setStaffList] = useState([
    {
      id: 1,
      name: 'Dr. Sarah Smith',
      specialty: 'General Dentistry',
      status: 'On Duty',
      patientLoad: 24,
      appointments: 156,
      image: 'https://picsum.photos/400/400?random=1',
      schedule: 'Mon–Fri | 09:00 → 17:00',
      services: ['Cleaning', 'Checkup', 'Extraction'],
      experience: 8,
    },
    {
      id: 2,
      name: 'Dr. Michael Johnson',
      specialty: 'Orthodontics',
      status: 'On Duty',
      patientLoad: 18,
      appointments: 142,
      image: 'https://picsum.photos/400/400?random=2',
      schedule: 'Mon–Fri | 10:00 → 18:00',
      services: ['Braces', 'Consultation'],
      experience: 10,
    },
  ]);

  const [selectedStaff, setSelectedStaff] = useState(null);
  const [showModal, setShowModal] = useState(false);

  /* ===== FORM STATE ===== */
  const [form, setForm] = useState({
    name: '',
    specialty: '',
    experience: '',
    services: '',
  });

  const [selectedDays, setSelectedDays] = useState([]);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const schedule =
      selectedDays.length && startTime && endTime
        ? `${selectedDays.join(', ')} | ${startTime} → ${endTime}`
        : 'Not specified';

    const newStaff = {
      id: Date.now(),
      name: form.name,
      specialty: form.specialty,
      experience: form.experience,
      services: form.services.split(',').map(s => s.trim()),
      status: 'On Duty',
      patientLoad: 0,
      appointments: 0,
      schedule,
      image: imagePreview || 'https://picsum.photos/400/400',
    };

    setStaffList([...staffList, newStaff]);
    setShowModal(false);

    // reset
    setForm({ name: '', specialty: '', experience: '', services: '' });
    setSelectedDays([]);
    setStartTime('');
    setEndTime('');
    setImagePreview(null);
  };

  /* ================= PROFILE VIEW ================= */
  if (selectedStaff) {
    return (
      <StaffProfile
        staff={selectedStaff}
        onBack={() => setSelectedStaff(null)}
      />
    );
  }

  /* ================= MAIN VIEW ================= */
  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Dentists & Staff</h1>
          <p className="page-subtitle">Manage dental team and staff members</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Add Staff Member
        </button>
      </div>

      <div className="staff-grid">
        {staffList.map((staff) => (
          <div key={staff.id} className="staff-card">
            <div
              className="staff-image"
              style={{ backgroundImage: `url(${staff.image})` }}
            />
            <div className="staff-info">
              <h3>{staff.name}</h3>
              <p className="staff-specialty">{staff.specialty}</p>

              <span className={`badge ${staff.status === 'On Duty' ? 'badge-success' : 'badge-gray'}`}>
                {staff.status}
              </span>

              <div className="staff-stats">
                <div>Patient Load: {staff.patientLoad}</div>
                <div>Total Appointments: {staff.appointments}</div>
              </div>

              <button
                className="btn-view-profile"
                onClick={() => setSelectedStaff(staff)}
              >
                <Eye size={16} /> View Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Add Staff</h2>
              <X onClick={() => setShowModal(false)} />
            </div>

            <form onSubmit={handleSubmit}>
              <input
                placeholder="Full Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                placeholder="Specialty"
                value={form.specialty}
                onChange={(e) => setForm({ ...form, specialty: e.target.value })}
              />

              <input
                type="number"
                placeholder="Years of Experience"
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
              />

              <input
                placeholder="Services (comma separated)"
                value={form.services}
                onChange={(e) => setForm({ ...form, services: e.target.value })}
              />

              <label className="form-label">Work Days</label>
              <div className="days-selector">
                {daysOfWeek.map(day => (
                  <button
                    type="button"
                    key={day}
                    className={`day-pill ${selectedDays.includes(day) ? 'active' : ''}`}
                    onClick={() => toggleDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="time-row">
                <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} />
                <span>→</span>
                <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} />
              </div>

              <input type="file" accept="image/*" onChange={handleImageUpload} />
              {imagePreview && <img src={imagePreview} className="image-preview" />}

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Staff;
