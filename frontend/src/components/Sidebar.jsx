import { NavLink } from "react-router-dom";
import {
  Calendar,
  Users,
  UserCheck,
  DollarSign,
  Package,
  Activity,
  FileText,
  Settings
} from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const menuItems = [
    { to: "/app", icon: <Activity size={20} />, label: "Dashboard", end: true },
    { to: "/app/appointments", icon: <Calendar size={20} />, label: "Appointments" },
    { to: "/app/patients", icon: <Users size={20} />, label: "Patients" },
    { to: "/app/staff", icon: <UserCheck size={20} />, label: "Dentists & Staff" },
    { to: "/app/services", icon: <Activity size={20} />, label: "Services" },
    { to: "/app/billing", icon: <DollarSign size={20} />, label: "Billing" },
    { to: "/app/inventory", icon: <Package size={20} />, label: "Inventory" },
    { to: "/app/reports", icon: <FileText size={20} />, label: "Reports" },
    { to: "/app/settings", icon: <Settings size={20} />, label: "Settings" },
  ];

  return (
    <div className="sidebar">
      <div className="logo">
        <div className="logo-icon">🦷</div>
        <div>
          <div className="logo-title">DentaCare</div>
          <div className="logo-subtitle">Management</div>
        </div>
      </div>

      <nav className="nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
