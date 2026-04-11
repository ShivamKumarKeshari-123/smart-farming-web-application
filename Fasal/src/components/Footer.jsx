import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-section">
          <h2>🌱 Fasal</h2>
          <p>
            Revolutionizing agriculture with smart technology
            for sustainable growth.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Crop</li>
            <li>Weather</li>
            <li>Irrigation</li>
          </ul>
        </div>

        {/* Features */}
        <div className="footer-section">
          <h3>Features</h3>
          <ul>
            <li>Crop Management</li>
            <li>Irrigation</li>
            <li>Weather Forecast</li>
            <li>Reports</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@fasal.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2024 Fasal. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;