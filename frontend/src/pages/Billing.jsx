import { useState } from "react"
import { Eye, Edit, X } from "lucide-react"
import "./Billing.css"

export default function BillingPage() {
  const [viewInvoice, setViewInvoice] = useState(null)
  const [invoices, setInvoices] = useState([
    {
      id: "INV001",
      patient: "John Doe",
      amount: "$350",
      status: "Paid",
      date: "2025-12-01",
      paymentMethod: "Credit Card",
    },
    {
      id: "INV002",
      patient: "Jane Wilson",
      amount: "$800",
      status: "Unpaid",
      date: "2025-12-02",
      paymentMethod: "Pending",
    },
    {
      id: "INV003",
      patient: "Mike Brown",
      amount: "$150",
      status: "Paid",
      date: "2025-12-02",
      paymentMethod: "Cash",
    },
  ])

  const [selected, setSelected] = useState(null)
  const [mode, setMode] = useState(null) // view | edit | delete

  const closeModal = () => {
    setSelected(null)
    setMode(null)
  }

  const handleSave = () => {
    setInvoices((prev) =>
      prev.map((i) => (i.id === selected.id ? selected : i))
    )
    closeModal()
  }

  const handleDelete = () => {
    setInvoices((prev) => prev.filter((i) => i.id !== selected.id))
    closeModal()
  }
if (viewInvoice) {
  return (
    <div className="page-content">
      <button
        className="link-back"
        onClick={() => setViewInvoice(null)}
      >
        ← Back to Invoices
      </button>

      <div className="invoice-header">
        <h1>Invoice Details</h1>
        <button className="btn-primary">
          Download Receipt
        </button>
      </div>

      <div className="invoice-card">
        {/* TOP */}
        <div className="invoice-top">
          <div>
            <h2 className="clinic-name">DentaCare Clinic</h2>
            <p>123 Medical Center Dr.</p>
            <p>City, State 12345</p>
            <p>Phone: (555) 000-0000</p>
          </div>

          <div className="invoice-meta">
            <h3>INVOICE</h3>
            <p>Invoice #: {viewInvoice.id}</p>
            <p>Date: {viewInvoice.date}</p>
            <p>Due Date: 2025-12-15</p>
          </div>
        </div>

        {/* BILL TO */}
        <div className="bill-to">
          <strong>Bill To:</strong>
          <p>{viewInvoice.patient}</p>
          <p>123 Main St, City</p>
          <p>(555) 123-4567</p>
        </div>

        {/* TABLE */}
        <table className="invoice-table">
          <thead>
            <tr>
              <th>Service</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dental Cleaning</td>
              <td>1</td>
              <td>$80</td>
              <td>$80</td>
            </tr>
            <tr>
              <td>Teeth Whitening</td>
              <td>1</td>
              <td>$270</td>
              <td>$270</td>
            </tr>
          </tbody>
        </table>

        {/* TOTALS */}
        <div className="invoice-totals">
          <div><span>Subtotal:</span><span>$350</span></div>
          <div><span>Tax:</span><span>$0</span></div>
          <div className="total">
            <span>Total:</span>
            <span>$350</span>
          </div>
        </div>

        {/* FOOTER */}
        <div className="invoice-footer">
          <span>Payment Method: {viewInvoice.paymentMethod}</span>
          <span className="badge badge-success">Paid</span>
        </div>
      </div>
    </div>
  )
}

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Billing</h1>
          <p className="page-subtitle">Manage invoices and payments</p>
        </div>
      </div>

      <div className="billing-stats">
        <div className="billing-stat-card">
          <div className="stat-label">Total Revenue</div>
          <div className="stat-value stat-value-green">$45,850</div>
        </div>
        <div className="billing-stat-card">
          <div className="stat-label">Paid Invoices</div>
          <div className="stat-value stat-value-green">$38,200</div>
        </div>
        <div className="billing-stat-card">
          <div className="stat-label">Unpaid Invoices</div>
          <div className="stat-value stat-value-red">$7,650</div>
        </div>
        <div className="billing-stat-card">
          <div className="stat-label">Total Invoices</div>
          <div className="stat-value">245</div>
        </div>
      </div>

      <div className="section-card">
        <h2>Recent Invoices</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>INVOICE</th>
              <th>PATIENT</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
              <th>DATE</th>
              <th>PAYMENT</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="text-teal">{inv.id}</td>
                <td>{inv.patient}</td>
                <td>{inv.amount}</td>
                <td>
                  <span
                    className={`badge ${
                      inv.status === "Paid"
                        ? "badge-success"
                        : "badge-danger"
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td>{inv.date}</td>
                <td>{inv.paymentMethod}</td>
                <td>
                  <div className="action-buttons">
<Eye
  size={16}
  className="action-icon"
  onClick={() => setViewInvoice(inv)}
/>

                    <Edit
                      size={16}
                      className="action-icon"
                      onClick={() => {
                        setSelected({ ...inv })
                        setMode("edit")
                      }}
                    />
                    <X
                      size={16}
                      className="action-icon text-red"
                      onClick={() => {
                        setSelected(inv)
                        setMode("delete")
                      }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {mode && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>
              {mode === "view"
                ? "Invoice Details"
                : mode === "edit"
                  ? "Edit Invoice"
                  : "Delete Invoice"}
            </h2>

            {mode !== "delete" && (
  <div className="form-grid">

    {/* Patient */}
    <div className="form-group">
      <label>Patient</label>
      <input
        type="text"
        value={selected.patient}
        disabled={mode === "view"}
        onChange={(e) =>
          setSelected({ ...selected, patient: e.target.value })
        }
      />
    </div>

    {/* Amount */}
    <div className="form-group">
      <label>Amount</label>
      <input
        type="number"
        value={selected.amount.replace("$", "")}
        disabled={mode === "view"}
        onChange={(e) =>
          setSelected({ ...selected, amount: `$${e.target.value}` })
        }
      />
    </div>

    {/* Status (SELECT) */}
    <div className="form-group">
      <label>Status</label>
      <select
        value={selected.status}
        disabled={mode === "view"}
        onChange={(e) =>
          setSelected({ ...selected, status: e.target.value })
        }
      >
        <option value="Paid">Paid</option>
        <option value="Unpaid">Unpaid</option>
      </select>
    </div>

    {/* Date */}
    <div className="form-group">
      <label>Date</label>
      <input
        type="date"
        value={selected.date}
        disabled={mode === "view"}
        onChange={(e) =>
          setSelected({ ...selected, date: e.target.value })
        }
      />
    </div>

    {/* Payment Method (SELECT) */}
    <div className="form-group">
      <label>Payment Method</label>
      <select
        value={selected.paymentMethod}
        disabled={mode === "view"}
        onChange={(e) =>
          setSelected({ ...selected, paymentMethod: e.target.value })
        }
      >
        <option value="Credit Card">Credit Card</option>
        <option value="Cash">Cash</option>
        <option value="Pending">Pending</option>
        <option value="Bank Transfer">Bank Transfer</option>
      </select>
    </div>

  </div>
)}


            {mode === "delete" && (
              <p className="delete-text">
                Delete invoice <strong>{selected.id}</strong>?
              </p>
            )}

            <div className="modal-actions">
              <button className="btn-secondary" onClick={closeModal}>
                Cancel
              </button>
              {mode === "edit" && (
                <button className="btn-primary" onClick={handleSave}>
                  Save
                </button>
              )}
              {mode === "delete" && (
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
