import React from "react";
import "../App.css";
import diningImg from "../assets/dining.png"; 

function FineDining() {
  return (
    <section className="dining">
      <div className="dining-image">
        <img src={diningImg} alt="Fine Dining" />
      </div>

      <div className="dining-content">
        <h2>Fine Dining Experience</h2>
        <p>
          Enjoy world-class cuisine prepared by top chefs. Our elegant dining
          atmosphere and exceptional service create unforgettable memories.
        </p>
        <button>Explore Menu</button>
      </div>
    </section>
  );
}

export default FineDining;
