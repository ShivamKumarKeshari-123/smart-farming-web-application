import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <h1>🌱 Smart Farming with Fasal</h1>
          <p>Optimize your farm using technology, data & automation</p>

          <div className="hero-buttons">
            <button className="btn">Get Started</button>
            <button className="btn-outline">Learn More</button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="features">
        <h2>Our Features</h2>

        <div className="cards">

          <div className="card">
            <h3>🌱 Soil Monitoring</h3>
            <p>Check soil health and nutrients in real-time.</p>
          </div>

          <div className="card">
            <h3>🌦 Weather Forecast</h3>
            <p>Get accurate weather updates for better planning.</p>
          </div>

          <div className="card">
            <h3>💧 Smart Irrigation</h3>
            <p>Automated irrigation system to save water.</p>
          </div>

          <div className="card">
            <h3>📊 Crop Analytics</h3>
            <p>Analyze crop growth and increase productivity.</p>
          </div>

        </div>
      </div>

      {/* Extra Section */}
      <div className="about">
        <h2>Why Choose Fasal?</h2>
        <p>
          Fasal helps farmers make data-driven decisions, improve yield,
          and reduce costs using smart farming technology.
        </p>
      </div>

    </div>
  );
}

export default Home;