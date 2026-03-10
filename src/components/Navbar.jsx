import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  if (!currentUser || location.pathname === "/login") {
    return null;
  }

  return (
    <aside className="sidebar d-flex flex-column p-4 glass-panel m-3" style={{ width: "260px", height: "calc(100vh - 40px)", position: "sticky", top: "20px" }}>
      {/* 🚀 LOGO */}
      <div className="d-flex align-items-center gap-3 mb-5 px-2">
        <div className="logo-icon bg-primary rounded-3 d-flex align-items-center justify-content-center" style={{ width: "40px", height: "40px", boxShadow: "0 0 20px var(--primary-glow)" }}>
          <span className="fs-4 text-white">F</span>
        </div>
        <h4 className="mb-0 fw-bold gradient-text">FinTrack</h4>
      </div>

      {/* 🧭 NAVIGATION */}
      <div className="nav flex-column gap-2 flex-grow-1">
        <NavLink
          to="/"
          className={({ isActive }) => `nav-link sidebar-item ${isActive ? "active" : ""}`}
          end
        >
          <span className="me-3 opacity-75">📊</span> Overview
        </NavLink>
        <NavLink
          to="/transactions"
          className={({ isActive }) => `nav-link sidebar-item ${isActive ? "active" : ""}`}
        >
          <span className="me-3 opacity-75">💳</span> Transactions
        </NavLink>
        <NavLink
          to="/analytics"
          className={({ isActive }) => `nav-link sidebar-item ${isActive ? "active" : ""}`}
        >
          <span className="me-3 opacity-75">📈</span> Analytics
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) => `nav-link sidebar-item ${isActive ? "active" : ""}`}
        >
          <span className="me-3 opacity-75">⚙️</span> Settings
        </NavLink>
      </div>

      {/* 👤 USER PROFILE */}
      <div className="mt-auto pt-4 border-top border-secondary border-opacity-25 px-2">
        <div className="d-flex align-items-center gap-3 mb-3">
          <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center text-white fw-bold" style={{ width: "40px", height: "40px" }}>
            {currentUser.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <div className="fw-bold small text-nowrap text-white">{currentUser.name}</div>
            <div className="text-muted small text-nowrap">Premium Account</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="btn btn-outline-danger w-100 btn-sm d-flex align-items-center justify-content-center gap-2"
          style={{ borderRadius: "10px" }}
        >
          <span>🚪</span> Logout
        </button>
      </div>

      <style>
        {`
          .sidebar-item {
            color: var(--text-muted) !important;
            padding: 12px 20px !important;
            border-radius: 14px !important;
            transition: all 0.3s ease;
            font-weight: 500;
          }
          .sidebar-item:hover {
            background: rgba(255, 255, 255, 0.05);
            color: var(--text-main) !important;
            transform: translateX(5px);
          }
          .sidebar-item.active {
            background: var(--primary) !important;
            color: white !important;
            box-shadow: 0 8px 20px var(--primary-glow);
          }
          .sidebar-item.active span {
            opacity: 1 !important;
          }
        `}
      </style>
    </aside>
  );
}

export default Navbar;
