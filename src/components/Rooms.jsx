import React from "react";
import "../App.css";
import room1 from "../assets/room1.png";
import room2 from "../assets/room2.png";
import room3 from "../assets/room3.png";

function Rooms() {
  const rooms = [
    { title: "Deluxe Room", price: "₹3500 / Night", img: room1 },
    { title: "Executive Suite", price: "₹5500 / Night", img: room2 },
    { title: "Presidential Suite", price: "₹9000 / Night", img: room3 },
  ];

  return (
    <section className="rooms">
      <h2>Our Accommodation</h2>

      <div className="room-container">
        {rooms.map((room, index) => (
          <div className="room-card" key={index}>
            <img src={room.img} alt={room.title} />
            <h3>{room.title}</h3>
            <p>{room.price}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Rooms;
