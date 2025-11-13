import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { Eye, EyeOff } from "lucide-react";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const { name, email, mobile, username, password, confirmPassword } = formData;

    if (!name || !email || !mobile || !username || !password || !confirmPassword) {
      Swal.fire("⚠️ Missing Fields", "Please fill in all fields.", "warning");
      return false;
    }

    // Gmail validation
    const gmailRegex = /^[^\s@]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
      Swal.fire(
        "Invalid Email",
        "Please enter a valid Gmail address ending with @gmail.com.",
        "error"
      );
      return false;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      Swal.fire("Invalid Mobile", "Please enter a valid 10-digit mobile number.", "error");
      return false;
    }

    if (password !== confirmPassword) {
      Swal.fire("Password Mismatch", "Passwords do not match.", "error");
      return false;
    }

    // Password must start with capital, contain @, and at least one number
    // Password must start with capital, contain @, and at least one number
    const passwordRegex = /^[A-Z](?=.*\d)(?=.*@).+$/;
    if (!passwordRegex.test(password)) {
      Swal.fire(
        "Weak Password",
        "Password must start with a capital letter, include '@', and contain at least one number.",
        "warning"
      );
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/Auth/signup", formData);
      if (res.status === 200) {
        Swal.fire("🎉 Success", res.data.message, "success").then(() =>
          navigate("/login")
        );
      }
    } catch (err) {
      if (err.response?.status === 409) {
        Swal.fire("❌ Username Taken", "This username already exists. Try another.", "error");
      } else {
        Swal.fire("❌ Error", err.response?.data?.message || "Signup failed", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <h1 className="brand-title">Tiger Marley Dashboard</h1>
        <h2 className="sub-title">Create Account</h2>
        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            maxLength="10"
          />
          <input
            type="text"
            name="username"
            placeholder="Choose a Username"
            value={formData.username}
            onChange={handleChange}
          />
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            <span className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>
          <div className="password-field">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <span className="toggle-password" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>

          <button type="submit" className="signup-button" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="login-links">
          <p>
            Already have an account?{" "}
            <span className="signup-link" onClick={() => navigate("/login")}>
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
