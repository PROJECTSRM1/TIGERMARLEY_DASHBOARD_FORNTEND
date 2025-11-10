import React from "react";
import "./Topbar.css";

function Topbar() {
  const username = localStorage.getItem("username") || "Admin";

  const formattedUsername =
    username.charAt(0).toUpperCase() + username.slice(1).toLowerCase();

  const avatarInitial = formattedUsername.charAt(0);

  return (
    <header className="topbar">
      <div className="topbar-left"></div>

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
