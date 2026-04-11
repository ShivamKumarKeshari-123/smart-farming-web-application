import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

import Home from "./pages/Home";
import Crop from "./pages/Crop";
import Weather from "./pages/Weather";
import Irrigation from "./pages/Irrigation";
import Reports from "./pages/Reports";
import Contact from "./pages/Contact";
import Login from "./pages/login";
import Footer from "./components/Footer";




function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crop" element={<Crop />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/irrigation" element={<Irrigation />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
            <Footer />

    </>
  );
}

export default App;