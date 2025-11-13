import React from "react";
import "./Topbar.css";

function Topbar() {
  // Get the username from localStorage
  const storedUsername = localStorage.getItem("username");

  // Determine if username exists and is valid
  const validUsername =
    storedUsername && storedUsername.trim() !== "" && storedUsername !== "undefined"
      ? storedUsername
      : "Admin";

  // Format: capitalize first letter, rest lowercase
  const formattedUsername =
    validUsername.charAt(0).toUpperCase() + validUsername.slice(1).toLowerCase();

  // Avatar: show first letter in uppercase
  const avatarInitial = formattedUsername.charAt(0).toUpperCase();

  return (
    <header className="topbar">
      <h2 className="topbar-title">Tiger Marley Dashboard</h2>

      <div className="topbar-right">
        <div className="topbar-user">
          <span className="username">{formattedUsername}</span>
          <div className="avatar-circle">{avatarInitial}</div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
