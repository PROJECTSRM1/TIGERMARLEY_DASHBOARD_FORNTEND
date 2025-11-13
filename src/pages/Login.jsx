import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    try {
      // Call backend login API
      const res = await axios.post("http://localhost:5000/api/Auth/login", {
        username,
        password,
      });

      // If login is successful:
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", res.data.username || username);

      // Update app state
      setIsLoggedIn(true);

      // Navigate to dashboard
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid username or password.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <form className="login-form" onSubmit={handleLogin}>
          <h1 className="login-card-title">Tiger Marley Dashboard</h1>
          <h2>Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {error && <p className="error-message">{error}</p>}

          <div className="login-links">
            <p>
              <span
                className="signup-link"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </span>
            </p>
            <p className="signup-text">
              Don’t have an account?{" "}
              <span
                className="signup-link"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
