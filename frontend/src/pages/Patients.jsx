import { useState } from "react"
import { Eye, Edit, Trash2, Plus, X } from "lucide-react"
import PatientProfile from "./PatientProfile"
import "./Patients.css"

export default function Patients() {
  const [view, setView] = useState("list") // list | profile
  const [showForm, setShowForm] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState(null)

  const [patients, setPatients] = useState([
    {
      id: "P001",
      name: "John Doe",
      contact: "(555) 123-4567",
      email: "john@example.com",
      lastVisit: "2025-11-28",
      status: "Active",
      dob: "1985-06-15",
      address: "123 Main St, City",
      allergies: "Penicillin",
      conditions: "Diabetes Type 2",
      blood: "O+",
    },
  ])

  const emptyPatient = {
    id: "",
    name: "",
    contact: "",
    email: "",
    dob: "",
    address: "",
    allergies: "",
    conditions: "",
    blood: "",
    status: "Active",
  }

  const [formData, setFormData] = useState(emptyPatient)

  const openAddForm = () => {
    setFormData(emptyPatient)
    setEditMode(false)
    setShowForm(true)
  }

  const openEditForm = (patient) => {
    setFormData(patient)
    setEditMode(true)
    setShowForm(true)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editMode) {
      setPatients(patients.map(p => p.id === formData.id ? formData : p))
    } else {
      setPatients([...patients, { ...formData, id: `P00${patients.length + 1}` }])
    }

    setShowForm(false)
  }

  const handleDelete = (id) => {
   
      setPatients(patients.filter(p => p.id !== id))
  
  }

  if (view === "profile") {
    return (
      <PatientProfile
        patient={selectedPatient}
        onBack={() => setView("list")}
      />
    )
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Patients</h1>
          <p className="page-subtitle">Manage patient records and information</p>
        </div>
        <button className="btn-primary" onClick={openAddForm}>
          <Plus size={16} /> New Patient
        </button>
      </div>

      <div className="search-bar">
        <input placeholder="Search patients by name, ID, or contact..." />
      </div>

      <div className="section-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>CONTACT</th>
              <th>EMAIL</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td className="text-teal">{p.id}</td>
                <td>{p.name}</td>
                <td>{p.contact}</td>
                <td>{p.email}</td>
                <td>
                  <span className={`badge badge-${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <Eye onClick={() => { setSelectedPatient(p); setView("profile") }} />
                    <Edit onClick={() => openEditForm(p)} />
                    <Trash2 className="text-red" onClick={() => handleDelete(p.id)} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>{editMode ? "Edit Patient" : "New Patient"}</h2>
              <X onClick={() => setShowForm(false)} />
            </div>

            <form onSubmit={handleSubmit} className="form-grid">
              <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
              <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
              <input name="contact" placeholder="Contact" value={formData.contact} onChange={handleChange} />
              <input name="dob" type="date" value={formData.dob} onChange={handleChange} />
              <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
              <input name="blood" placeholder="Blood Type" value={formData.blood} onChange={handleChange} />
              <input name="allergies" placeholder="Allergies" value={formData.allergies} onChange={handleChange} />
              <input name="conditions" placeholder="Medical Conditions" value={formData.conditions} onChange={handleChange} />

              <button className="btn-primary full-width">
                {editMode ? "Update Patient" : "Create Patient"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
