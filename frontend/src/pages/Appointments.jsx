import { useState } from "react"
import { Edit, RefreshCw, X, Plus, Eye } from "lucide-react"
import "./Appointments.css"

const initialAppointments = [
  {
    id: "APT001",
    patient: "John Doe",
    dentist: "Dr. Smith",
    service: "Cleaning",
    dateTime: "2025-12-03 09:00 AM",
    status: "Confirmed",
  },
  {
    id: "APT002",
    patient: "Jane Wilson",
    dentist: "Dr. Johnson",
    service: "Root Canal",
    dateTime: "2025-12-03 10:30 AM",
    status: "Pending",
  },
  {
    id: "APT006",
    patient: "Emma Thompson",
    dentist: "Dr. Martinez",
    service: "Whitening",
    dateTime: "2025-12-05 10:00 AM",
    status: "Cancelled",
  },
  {
    id: "APT007",
    patient: "Robert Lee",
    dentist: "Dr. Smith",
    service: "Crown",
    dateTime: "2025-12-05 11:30 AM",
    status: "Rescheduled",
  },
]

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [activeTab, setActiveTab] = useState("All")
  const [modalType, setModalType] = useState(null) // add | view | edit | delete
  const [selected, setSelected] = useState(null)

  const filtered =
    activeTab === "All"
      ? appointments
      : appointments.filter((a) => a.status === activeTab)

  const closeModal = () => {
    setModalType(null)
    setSelected(null)
  }

  const handleSave = () => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === selected.id ? selected : a))
    )
    closeModal()
  }

  const handleDelete = () => {
    setAppointments((prev) => prev.filter((a) => a.id !== selected.id))
    closeModal()
  }

  const handleAdd = () => {
    setAppointments([
      ...appointments,
      {
        ...selected,
        id: `APT${String(appointments.length + 1).padStart(3, "0")}`,
      },
    ])
    closeModal()
  }

  return (
    <div className="page-content">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>Appointments</h1>
          <p className="page-subtitle">Manage all clinic appointments</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setSelected({
              patient: "",
              dentist: "",
              service: "",
              dateTime: "",
              status: "Pending",
            })
            setModalType("add")
          }}
        >
          <Plus size={16} /> Add Appointment
        </button>
      </div>

      {/* TABS */}
      <div className="tabs">
        {["All", "Calendar View", "Pending", "Cancelled", "Rescheduled"].map(
          (t) => (
            <button
              key={t}
              className={`tab ${activeTab === t ? "active" : ""}`}
              onClick={() => setActiveTab(t)}
            >
              {t === "All" ? "All Appointments" : t}
            </button>
          )
        )}
      </div>

      {/* TABLE */}
      <div className="section-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Dentist</th>
              <th>Service</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((apt) => (
              <tr key={apt.id}>
                <td className="text-teal">{apt.id}</td>
                <td>{apt.patient}</td>
                <td>{apt.dentist}</td>
                <td>{apt.service}</td>
                <td>{apt.dateTime}</td>
                <td>
                  <span className={`badge badge-${apt.status.toLowerCase()}`}>
                    {apt.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    
                    <Edit
                      size={16}
                      onClick={() => {
                        setSelected({ ...apt })
                        setModalType("edit")
                      }}
                    />
                    <X
                      size={16}
                      className="text-red"
                      onClick={() => {
                        setSelected(apt)
                        setModalType("delete")
                      }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {modalType && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>
              {modalType === "view"
                ? "View Appointment"
                : modalType === "edit"
                ? "Edit Appointment"
                : modalType === "add"
                ? "Add Appointment"
                : "Delete Appointment"}
            </h2>

           {modalType !== "delete" && (
  <div className="form-grid">

    {/* Patient */}
    <div className="form-group">
      <label>Patient</label>
      <input
        type="text"
        value={selected.patient}
        disabled={modalType === "view"}
        onChange={(e) =>
          setSelected({ ...selected, patient: e.target.value })
        }
        placeholder="Patient name"
      />
    </div>

    {/* Dentist */}
    <div className="form-group">
      <label>Dentist</label>
      <select
        value={selected.dentist}
        disabled={modalType === "view"}
        onChange={(e) =>
          setSelected({ ...selected, dentist: e.target.value })
        }
      >
        <option value="">Select dentist</option>
        <option value="Dr. Smith">Dr. Smith</option>
        <option value="Dr. Johnson">Dr. Johnson</option>
        <option value="Dr. Martinez">Dr. Martinez</option>
      </select>
    </div>

    {/* Service */}
    <div className="form-group">
      <label>Service</label>
      <select
        value={selected.service}
        disabled={modalType === "view"}
        onChange={(e) =>
          setSelected({ ...selected, service: e.target.value })
        }
      >
        <option value="">Select service</option>
        <option value="Cleaning">Cleaning</option>
        <option value="Root Canal">Root Canal</option>
        <option value="Whitening">Whitening</option>
        <option value="Crown">Crown</option>
      </select>
    </div>

    {/* Date */}
    <div className="form-group">
      <label>Date</label>
      <input
        type="date"
        disabled={modalType === "view"}
        value={selected.dateTime?.split(" ")[0] || ""}
        onChange={(e) =>
          setSelected({
            ...selected,
            dateTime: `${e.target.value} ${selected.dateTime?.split(" ")[1] || "09:00 AM"}`,
          })
        }
      />
    </div>

    {/* Time */}
    <div className="form-group">
      <label>Time</label>
      <input
        type="time"
        disabled={modalType === "view"}
        onChange={(e) =>
          setSelected({
            ...selected,
            dateTime: `${selected.dateTime?.split(" ")[0] || "2025-12-01"} ${e.target.value}`,
          })
        }
      />
    </div>

    {/* Status */}
    <div className="form-group">
      <label>Status</label>
      <select
        value={selected.status}
        disabled={modalType === "view"}
        onChange={(e) =>
          setSelected({ ...selected, status: e.target.value })
        }
      >
        <option value="Pending">Pending</option>
        <option value="Confirmed">Confirmed</option>
        <option value="Cancelled">Cancelled</option>
        <option value="Rescheduled">Rescheduled</option>
      </select>
    </div>

  </div>
)}


            {modalType === "delete" && (
              <p className="delete-text">
                Delete appointment <strong>{selected.id}</strong>?
              </p>
            )}

            <div className="modal-actions">
              <button className="btn-secondary" onClick={closeModal}>
                Cancel
              </button>

              {modalType === "edit" && (
                <button className="btn-primary" onClick={handleSave}>
                  Save
                </button>
              )}

              {modalType === "add" && (
                <button className="btn-primary" onClick={handleAdd}>
                  Add
                </button>
              )}

              {modalType === "delete" && (
                <button className="btn-danger" onClick={handleDelete}>
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
