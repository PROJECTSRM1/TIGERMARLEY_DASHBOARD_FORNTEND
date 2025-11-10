import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { username }
      );

      Swal.fire({
        title: "✅ Reset Link Sent!",
        text: res.data.message,
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#ff512f",
      });

    } catch (err) {
      Swal.fire({
        title: "❌ Error",
        text: err.response?.data?.message || "Reset request failed",
        icon: "error",
        confirmButtonText: "Try Again",
        confirmButtonColor: "#dd2476",
      });
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleReset}>
        <h2>Forgot Password</h2>

        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <button type="submit">Send Reset Link</button>

        <div className="login-links">
          <p className="signup-text">
            Remember your password?{" "}
            <span className="signup-link" onClick={() => navigate("/")}>
              Back to Login
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default ForgotPassword;
