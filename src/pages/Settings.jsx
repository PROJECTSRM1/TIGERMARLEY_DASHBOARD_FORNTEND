import React, { useState } from "react";
import "./Settings.css";

function Settings() {
  const [settings, setSettings] = useState({
    siteName: "Tiger Marley Admin",
    adminName: "Venkata Ramana",
    email: "admin@tigermarley.com",
    theme: "dark",
    notifications: true,
    currency: "₹",
    supportEmail: "support@tigermarley.com",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    alert("✅ Settings have been saved successfully!");
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset to default settings?")) {
      setSettings({
        siteName: "Tiger Marley Admin",
        adminName: "Venkata Ramana",
        email: "admin@tigermarley.com",
        theme: "dark",
        notifications: true,
        currency: "₹",
        supportEmail: "support@tigermarley.com",
      });
    }
  };

  return (
    <div className="settings-container">
      <h1>⚙️ Settings</h1>
      <p className="subtitle">Manage your dashboard preferences and profile information.</p>

      {/* Profile Section */}
      <div className="settings-section">
        <h2>Profile Information</h2>
        <label>
          Admin Name
          <input
            type="text"
            name="adminName"
            value={settings.adminName}
            onChange={handleChange}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="settings-section">
        <h2>Dashboard Preferences</h2>
        <label>
          Site Name
          <input
            type="text"
            name="siteName"
            value={settings.siteName}
            onChange={handleChange}
          />
        </label>

        <label>
          Theme
          <select name="theme" value={settings.theme} onChange={handleChange}>
            <option value="light">🌞 Light Mode</option>
            <option value="dark">🌙 Dark Mode</option>
          </select>
        </label>

        <label className="checkbox">
          <input
            type="checkbox"
            name="notifications"
            checked={settings.notifications}
            onChange={handleChange}
          />
          Enable Email Notifications
        </label>
      </div>

      <div className="settings-section">
        <h2>Support & General</h2>
        <label>
          Currency
          <select
            name="currency"
            value={settings.currency}
            onChange={handleChange}
          >
            <option value="₹">₹ Rupees (INR)</option>
            <option value="$">$ Dollars (USD)</option>
            <option value="€">€ Euros (EUR)</option>
          </select>
        </label>

        <label>
          Support Email
          <input
            type="email"
            name="supportEmail"
            value={settings.supportEmail}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="settings-actions">
        <button className="save-btn" onClick={handleSave}>
          💾 Save Changes
        </button>
        <button className="reset-btn" onClick={handleReset}>
          🔄 Reset Defaults
        </button>
      </div>
    </div>
  );
}

export default Settings;
