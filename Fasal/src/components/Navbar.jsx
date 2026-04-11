import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🌱 Fasal</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/crop">Crop</Link></li>
        <li><Link to="/weather">Weather</Link></li>
        <li><Link to="/irrigation">Irrigation</Link></li>
        <li><Link to="/reports">Reports</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>

      
    </nav>
  );
}

export default Navbar;