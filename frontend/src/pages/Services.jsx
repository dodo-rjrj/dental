import React, { useState } from "react";
import { Edit, Trash2, Plus } from "lucide-react";
import "./Services.css";

const Services = () => {
  const [services, setServices] = useState([
    {
      id: 1,
      name: "Dental Cleaning",
      category: "Preventive",
      price: 80,
      duration: "30 min",
      description: "Routine dental cleaning",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    duration: "",
    description: "",
  });

  const resetForm = () => {
    setForm({
      name: "",
      category: "",
      price: "",
      duration: "",
      description: "",
    });
    setEditingId(null);
  };

  const handleSave = () => {
    if (!form.name || !form.category) return;

    if (editingId) {
      setServices(
        services.map((s) =>
          s.id === editingId ? { ...form, id: editingId } : s
        )
      );
    } else {
      setServices([...services, { ...form, id: Date.now() }]);
    }

    setShowForm(false);
    resetForm();
  };

  const handleEdit = (service) => {
    setForm(service);
    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setServices(services.filter((s) => s.id !== id));
  };

  return (
    <div className="page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>Services</h1>
          <p>Manage dental services and procedures</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Add Service
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="card">
          <h2>Add New Service</h2>

          <div className="form-grid">
            <div>
              <label>Service Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter service name"
              />
            </div>

            <div>
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              >
                <option value="">Select category</option>
                <option value="Preventive">Preventive</option>
                <option value="Endodontics">Endodontics</option>
                <option value="Surgery">Surgery</option>
              </select>
            </div>

            <div>
              <label>Price</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="$0.00"
              />
            </div>

            <div>
              <label>Duration</label>
              <input
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="e.g. 30 min"
              />
            </div>

            <div className="full">
              <label>Description</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Enter service description"
              />
            </div>
          </div>

          <div className="form-actions">
            <button className="btn-primary" onClick={handleSave}>
              Save Service
            </button>
            <button
              className="btn-secondary"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>SERVICE NAME</th>
              <th>CATEGORY</th>
              <th>PRICE</th>
              <th>DURATION</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>
                  <span className="badge">{s.category}</span>
                </td>
                <td>${s.price}</td>
                <td>{s.duration}</td>
                <td>
                  <div className="actions">
                    <Edit onClick={() => handleEdit(s)} />
                    <Trash2 onClick={() => handleDelete(s.id)} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Services;
