import { ArrowLeft, Edit } from "lucide-react"
import "./Patients.css"

export default function PatientProfile({ patient, onBack }) {
  return (
    <div className="page-content">
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> Back to Patients
      </button>

      <div className="profile-header">
        <h1>Patient Profile</h1>
        
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h3>Basic Information</h3>
          <p><strong>Full Name</strong><br />{patient.name}</p>
          <p><strong>Date of Birth</strong><br />{patient.dob}</p>
          <p><strong>Contact</strong><br />{patient.contact}</p>
          <p><strong>Email</strong><br />{patient.email}</p>
          <p><strong>Address</strong><br />{patient.address}</p>
        </div>

        <div className="profile-card">
          <h3>Medical Information</h3>
          <p><strong>Allergies</strong><br /><span className="text-danger">{patient.allergies}</span></p>
          <p><strong>Medical Conditions</strong><br />{patient.conditions}</p>
          <p><strong>Blood Type</strong><br />{patient.blood}</p>
        </div>

        <div className="profile-card">
          <h3>Upcoming Appointments</h3>
          <div className="appointment-box">
            <strong>Checkup</strong>
            <p>2025-12-15 at 10:00 AM</p>
            <p className="text-muted">with Dr. Smith</p>
          </div>
        </div>
      </div>
    </div>
  )
}
