import React, { useEffect, useState } from "react";
import "./Page.css";
import { API_BASE } from "../api";

function Crop() {
  const [crops, setCrops] = useState([]);

  // 🔥 BACKEND SE DATA FETCH
  useEffect(() => {
    fetch(`${API_BASE}/api/crop`)
      .then(res => res.json())
      .then(data => setCrops(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="page">
      <h1>🌾 Crop Management</h1>

      <div className="card-container">

        {/* 🔁 Dynamic Data */}
        {crops.length > 0 ? (
          crops.map((crop, index) => (
            <div className="card" key={index}>
              <h3>{crop.name}</h3>
              <p>Soil: {crop.soil}</p>
              <p>Fertilizer: {crop.fertilizer}</p>
              <p>Status: {crop.status}</p>
            </div>
          ))
        ) : (
          <p>No crop data available</p>
        )}

      </div>
    </div>
  );
}

export default Crop;