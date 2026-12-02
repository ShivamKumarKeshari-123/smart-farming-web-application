import React, { useState } from "react";
import "./Login.css";
import farmImg from "../assets/farming.jpg";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ FINAL LOGIN FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields ❗");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        // 🔐 token save
        localStorage.setItem("token", data.token);

        alert("Login Successful ✅");

        // 🚀 redirect after login
        navigate("/dashboard"); // 👈 better than "/"
      } else {
        alert(data.message || "Invalid Credentials ❌");
      }

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* Left Form */}
        <div className="login-left">
          <h2>🌱 Fasal</h2>
          <p>Please Login to Your Account</p>

          <form onSubmit={handleSubmit}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <a href="#" className="forgot">Forgot Password?</a>

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>

        {/* Right Image */}
        <div className="login-right">
          <img src={farmImg} alt="farm" />
        </div>

      </div>
    </div>
  );
}

export default Login;