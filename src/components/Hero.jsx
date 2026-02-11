import React from "react";
import heroImg from "../assets/hero.png";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-container">
        <div className="hero-content">
          <h1>Welcome to Hotel IndiCorp</h1>
          <p>Luxury • Comfort • Elegance</p>
          <button className="hero-btn">Book Your Stay</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
