import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Logout.css";

function Logout({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleConfirm = () => {
    setIsLoggingOut(true);
    setShowPopup(false);

    // Clear all stored login/session data
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("token");

    setIsLoggedIn(false);

    // Redirect after small delay for animation
    setTimeout(() => {
      navigate("/login", { replace: true });
    }, 1500);
  };

  const handleCancel = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className="logout-page">
      {showPopup && (
        <div className="logout-popup">
          <div className="popup-card">
            <h2>Confirm Logout</h2>
            <p>Are you sure you want to log out?</p>
            <div className="popup-buttons">
              <button className="confirm-btn" onClick={handleConfirm}>
                Yes, Logout
              </button>
              <button className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {isLoggingOut && (
        <div className="logout-card">
          <h1>Logging Out...</h1>
          <p>We’re securely ending your session. Please wait.</p>
          <div className="spinner"></div>
        </div>
      )}
    </div>
  );
}

export default Logout;
