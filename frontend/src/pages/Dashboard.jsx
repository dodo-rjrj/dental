import {
  Calendar,
  Users,
  UserCheck,
  DollarSign,
  Clock,
} from "lucide-react"
import "./Dashboard.css"

export default function DashboardPage() {
  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Welcome back! Here's what's happening today.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-icon-teal">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Total Appointments Today</div>
            <div className="stat-value">24</div>
          </div>
          <div className="stat-change positive">↑ 12%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-teal">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Total Patients</div>
            <div className="stat-value">1,284</div>
          </div>
          <div className="stat-change positive">↑ 8%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-teal">
            <UserCheck size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Available Dentists</div>
            <div className="stat-value">3/4</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-teal">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Income Today</div>
            <div className="stat-value">$4,850</div>
          </div>
          <div className="stat-change positive">↑ 15%</div>
        </div>
      </div>

      <div className="dashboard-layout">
        <div className="dashboard-main">
          <div className="section-card">
            <h2>Appointments Today</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>PATIENT NAME</th>
                  <th>TIME</th>
                  <th>DENTIST</th>
                  <th>SERVICE</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John Doe</td>
                  <td>
                    <Clock size={14} /> 09:00 AM
                  </td>
                  <td>Dr. Smith</td>
                  <td>Cleaning</td>
                  <td>
                    <span className="badge badge-success">Confirmed</span>
                  </td>
                </tr>
                <tr>
                  <td>Jane Wilson</td>
                  <td>
                    <Clock size={14} /> 10:30 AM
                  </td>
                  <td>Dr. Johnson</td>
                  <td>Root Canal</td>
                  <td>
                    <span className="badge badge-purple">In Progress</span>
                  </td>
                </tr>
                <tr>
                  <td>Mike Brown</td>
                  <td>
                    <Clock size={14} /> 11:00 AM
                  </td>
                  <td>Dr. Smith</td>
                  <td>Extraction</td>
                  <td>
                    <span className="badge badge-warning">Pending</span>
                  </td>
                </tr>
                <tr>
                  <td>Sarah Davis</td>
                  <td>
                    <Clock size={14} /> 02:00 PM
                  </td>
                  <td>Dr. Lee</td>
                  <td>Checkup</td>
                  <td>
                    <span className="badge badge-success">Confirmed</span>
                  </td>
                </tr>
                <tr>
                  <td>Tom Anderson</td>
                  <td>
                    <Clock size={14} /> 03:30 PM
                  </td>
                  <td>Dr. Johnson</td>
                  <td>Filling</td>
                  <td>
                    <span className="badge badge-blue">Done</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-sidebar">
          <div className="section-card">
            <h3>Dentist Availability</h3>
            <div className="dentist-list">
              {[
                { name: "Dr. Smith", status: "Available", color: "green" },
                { name: "Dr. Johnson", status: "In Treatment", color: "orange" },
                { name: "Dr. Lee", status: "Available", color: "green" },
                { name: "Dr. Martinez", status: "Out", color: "red" },
              ].map((dentist, idx) => (
                <div key={idx} className="dentist-item">
                  <div className="dentist-avatar" />
                  <div className="dentist-info">
                    <div className="dentist-name">{dentist.name}</div>
                    <div className="dentist-status">{dentist.status}</div>
                  </div>
                  <div
                    className={`status-dot status-dot-${dentist.color}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="section-card">
            <h3>Upcoming Appointments</h3>
            <div className="upcoming-list">
              <div className="upcoming-item">
                <div className="upcoming-time">04:00 PM</div>
                <div className="upcoming-patient">Emma Thompson</div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-time">04:30 PM</div>
                <div className="upcoming-patient">Robert Lee</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
