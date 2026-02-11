import React from "react";
import "../App.css";
import expImg from "../assets/exp.png"; 

function Experience() {
  return (
    <section className="experience">
      <div className="experience-content">
        <h2>Experience Luxury</h2>
        <p>
          Enjoy premium hospitality, comfortable rooms, and world-class
          services in the heart of the city.
        </p>
        <button>Discover More</button>
      </div>

      <div className="exp-img">
        <img 
          src={expImg} 
          alt="Luxury Hotel Experience"
        />
      </div>
    </section>
  );
}

export default Experience;
