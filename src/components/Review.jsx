import React from "react";
import "../App.css";

function Review() {
  return (
    <section className="review">
      <h2>What Our Guests Say</h2>

      <div className="review-card">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="guest"
        />
       <p>
  “An absolutely amazing experience with Ravindra Yadav and Hotel Indicorp! 
  The rooms were spotless, the food was delicious, and the staff was incredibly 
  friendly and professional. Truly a top-notch hospitality experience. Highly recommended!”
</p>
<h4>- Guest Review for Ravindra Yadav, Hotel IndiCorp</h4>
      </div>
    </section>
  );
}

export default Review;
