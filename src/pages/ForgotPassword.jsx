import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      Swal.fire({
        title: "⚠️ Missing Email",
        text: "Please enter your email.",
        icon: "warning",
        confirmButtonColor: "#ff512f",
      });
      return;
    }

    // Gmail validation
    const gmailRegex = /^[^\s@]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
      Swal.fire({
        title: "❌ Invalid Email",
        text: "Please enter a valid Gmail address ending with @gmail.com.",
        icon: "error",
        confirmButtonColor: "#dd2476",
      });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email,
      });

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
        text: err.response?.data?.message || "Reset request failed. Please try again.",
        icon: "error",
        confirmButtonText: "Try Again",
        confirmButtonColor: "#dd2476",
      });
    }
  };

  const handleBackToLogin = () => {
    navigate("/", { state: { fromForgotPassword: true }, replace: true });
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleReset}>
        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter your Gmail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Send Reset Link</button>

        <div className="login-links">
          <p className="signup-text">
            Remember your password?{" "}
            <span className="signup-link" onClick={handleBackToLogin}>
              Back to Login
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default ForgotPassword;
