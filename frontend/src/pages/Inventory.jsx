import React, { useState } from "react"
import { AlertTriangle, X, Plus, Box, Package } from "lucide-react"
import "./Inventory.css"

export default function Inventory() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Face Masks (Box)",
      category: "Supplies",
      quantity: 12,
      reorderLevel: 15,
      expiryDate: "2026-06-20",
    },
    {
      id: 2,
      name: "Dental Floss",
      category: "Supplies",
      quantity: 8,
      reorderLevel: 10,
      expiryDate: "2027-01-10",
    },
    {
      id: 3,
      name: "Dental Burs (Set)",
      category: "Equipment",
      quantity: 5,
      reorderLevel: 10,
      expiryDate: "2026-12-01",
    },
  ])

  const [showForm, setShowForm] = useState(false)

  const lowStockItems = items.filter(i => i.quantity < i.reorderLevel)

  const handleAddItem = (item) => {
    setItems(prev => [...prev, { ...item, id: Date.now() }])
    setShowForm(false)
  }

  return (
    <div className="inventory-page">

      {/* HEADER */}
      <div className="inventory-header">
        <div>
          <h1>Inventory</h1>
          <p>Manage supplies and equipment</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Add Item
        </button>
      </div>

      {/* ALERT */}
      {lowStockItems.length > 0 && (
        <div className="alert-box">
          <div className="alert-title">
            <AlertTriangle size={20} />
            <span>Low Stock Alert</span>
          </div>
          <div className="alert-sub">
            {lowStockItems.length} items need reordering:
          </div>

          {lowStockItems.map(item => (
            <div className="alert-item" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <div className="alert-meta">
                  Current: {item.quantity} | Reorder Level: {item.reorderLevel}
                </div>
              </div>
              <button className="btn-reorder">Reorder</button>
            </div>
          ))}
        </div>
      )}

      {/* STATS */}
      <div className="stats-grid">
        <StatCard icon={<Box />} label="Total Items" value={items.length} />
        <StatCard icon={<Package />} label="In Stock" value={items.length - lowStockItems.length} green />
        <StatCard icon={<AlertTriangle />} label="Low Stock" value={lowStockItems.length} red />
      </div>

      {/* TABLE */}
      <div className="table-card">
        <h2>Stock List</h2>
        <table>
          <thead>
            <tr>
              <th>ITEM NAME</th>
              <th>CATEGORY</th>
              <th>QUANTITY</th>
              <th>REORDER LEVEL</th>
              <th>EXPIRY DATE</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => {
              const low = item.quantity < item.reorderLevel
              return (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td><span className="badge gray">{item.category}</span></td>
                  <td>{item.quantity}</td>
                  <td>{item.reorderLevel}</td>
                  <td>{item.expiryDate}</td>
                  <td>
                    <span className={`badge ${low ? "red" : "green"}`}>
                      {low ? "Low Stock" : "In Stock"}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* FORM MODAL */}
      {showForm && <InventoryForm onClose={() => setShowForm(false)} onSubmit={handleAddItem} />}
    </div>
  )
}

/* ---------- SUB COMPONENTS ---------- */

function StatCard({ icon, label, value, green, red }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${green ? "green" : red ? "red" : ""}`}>
        {icon}
      </div>
      <div className="stat-label">{label}</div>
      <div className={`stat-value ${green ? "green" : red ? "red" : ""}`}>
        {value}
      </div>
    </div>
  )
}

function InventoryForm({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    category: "Supplies",
    quantity: 0,
    reorderLevel: 0,
    expiryDate: "",
  })

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Add New Item</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <form onSubmit={submit} className="modal-body">
          <input name="name" placeholder="Item name" onChange={handleChange} required />
          <select name="category" onChange={handleChange}>
            <option>Supplies</option>
            <option>Medication</option>
            <option>Equipment</option>
          </select>

          <div className="two-cols">
            <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} />
            <input name="reorderLevel" type="number" placeholder="Reorder level" onChange={handleChange} />
          </div>

          <input name="expiryDate" type="date" onChange={handleChange} />

          <button className="btn-primary full">Add to Inventory</button>
        </form>
      </div>
    </div>
  )
}
