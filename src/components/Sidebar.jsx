import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("isLoggedIn");
      navigate("/logout");
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo" onClick={() => navigate("/dashboard")}>
        TIGER MARLEY
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            🏠 Overview
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/products"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            🛍️ Products
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/orders"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            📦 Orders
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/customers"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            👥 Customers
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/inventory"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            📦 Inventory
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/support-tickets"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            🎫 Support Tickets
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/analytics"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            📊 Analytics
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            ⚙️ Settings
          </NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        <button className="sidebar-btn logout" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
