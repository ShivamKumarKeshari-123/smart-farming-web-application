import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { API_BASE } from "../api";

function Dashboard() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch(`${API_BASE}/dashboard`, {
      headers: {
        Authorization: token
      }
    })
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  return (
    <div className="dashboard">

      <h1>🌱 Dashboard</h1>
      <p className="welcome">{message}</p>

      <div className="cards">

        <div className="card">
          <h2>🌾 Crop Status</h2>
          <p>Healthy Growth</p>
        </div>

        <div className="card">
          <h2>💧 Irrigation</h2>
          <p>System Active</p>
        </div>

        <div className="card">
          <h2>🌦 Weather</h2>
          <p>32°C, Clear Sky</p>
        </div>

        <div className="card">
          <h2>📊 Reports</h2>
          <p>View Analytics</p>
        </div>

      </div>

      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/login");
        }}
      >
        Logout
      </button>

    </div>
  );
}

export default Dashboard;