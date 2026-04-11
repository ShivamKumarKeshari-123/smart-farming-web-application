import React from "react";
import "./Page.css";

function Reports() {
  return (
    <div className="page">
      <h1>📊 Reports & Analytics</h1>

      <div className="card-container">
        <div className="card">
          <h3>Crop Yield</h3>
          <p>1200 kg</p>
        </div>

        <div className="card">
          <h3>Water Usage</h3>
          <p>500 Liters</p>
        </div>

        <div className="card">
          <h3>Profit</h3>
          <p>₹25,000</p>
        </div>
      </div>
    </div>
  );
}

export default Reports;