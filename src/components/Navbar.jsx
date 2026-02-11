import React, { useState, useEffect } from "react";
import "../App.css";

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={sticky ? "navbar sticky" : "navbar"}>
      
      <div className="logo">
        Hotel <span>IndiCorp</span>
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li className="active-link">Home</li>
        <li>Rooms</li>
        <li>Dining</li>
        <li>Contact</li>
      </ul>

      <button className="book-btn">Book Now</button>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

    </nav>
  );
}

export default Navbar;
