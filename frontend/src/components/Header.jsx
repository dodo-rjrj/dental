import React, { useState, useRef, useEffect } from "react";
import { Bell, Search, ChevronDown, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header">
      {/* SEARCH */}
      <div className="search-container">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search patients, appointments, services..."
        />
      </div>

      {/* ACTIONS */}
      <div className="header-actions">
        {/* NOTIFICATIONS */}
        <div
          className="notification-bell"
          onClick={() => navigate("/app/notifications")}
        >
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </div>

        {/* USER MENU */}
        <div className="user-menu" ref={menuRef}>
          {/* USER TRIGGER */}
          <div
            className="user-trigger"
            onClick={() => setOpen((prev) => !prev)}
          >
            <div className="user-avatar">A</div>
            <div className="user-name">Dr. Admin</div>
            <ChevronDown size={16} />
          </div>

          {/* DROPDOWN */}
          {open && (
            <div className="dropdown">
              <div
                className="dropdown-item"
                onClick={() => {
                  setOpen(false);
                  navigate("/app/profile");
                }}
              >
                <User size={16} />
                Profile
              </div>

              <div
                className="dropdown-item logout"
                onClick={() => {
                  setOpen(false);
                  logout();
                  navigate("/login");
                }}
              >
                <LogOut size={16} />
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
