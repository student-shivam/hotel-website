import React from "react";
import "../App.css";


import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        <div>
          <h3>Hotel Indicorp</h3>
          <p>Experience luxury like never before</p>

          <div className="social-icons">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>

        <div>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Accommodation</p>
          <p>Dining</p>
          <p>Contact Us</p>
          <p>Privacy Policy</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>Address: Noida Sector-63, Uttar Pradesh, India</p>
          <p>Email: infoindico@gmail.com</p>
          <p>Phone: +91 9876543210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Hotel Indicorp. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
