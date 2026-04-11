import React from "react";
import "./Page.css";

function Weather() {
  return (
    <div className="page">
      <h1>🌦 Weather Forecast</h1>

      <div className="card-container">
        <div className="card">
          <h3>Temperature</h3>
          <p>32°C</p>
        </div>

        <div className="card">
          <h3>Humidity</h3>
          <p>70%</p>
        </div>

        <div className="card">
          <h3>Rain Chance</h3>
          <p>20%</p>
        </div>
      </div>
    </div>
  );
}

export default Weather;