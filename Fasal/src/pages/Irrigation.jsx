import React, { useState } from "react";
import "./Page.css";

function Irrigation() {
  const [status, setStatus] = useState("OFF");

  const toggleIrrigation = () => {
    setStatus(status === "OFF" ? "ON" : "OFF");
  };

  return (
    <div className="page">
      <h1>💧 Irrigation System</h1>

      <div className="card">
        <h3>Status: {status}</h3>
        <button onClick={toggleIrrigation} className="btn">
          Turn {status === "OFF" ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  );
}

export default Irrigation;