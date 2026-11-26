import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">Welcome to Luxury Stay</h1>
        <p className="about-subtitle">"Where elegance meets comfort."</p>

        <img
          src="https://github.com/Ganapathi09/hotelimg/blob/main/fernando-alvarez-rodriguez-M7GddPqJowg-unsplash.jpg?raw=true"
          alt="Luxury Hotel"
          className="about-image"
        />

        <div className="about-section">
          <h2>About Us</h2>
          <p>
            Nestled in the heart of the city, <strong>Luxury Stay</strong>{" "}
            offers a perfect blend of elegance and modern comfort. Guests enjoy
            world-class amenities, fine dining, and an atmosphere designed for
            ultimate relaxation.
          </p>
        </div>

        <div className="about-section">
          <h2>Why Choose Us?</h2>
          <ul className="about-list">
            <li>Elegant rooms with breathtaking views</li>
            <li>Michelin-star dining experience</li>
            <li>Exclusive spa & wellness services</li>
            <li>Prime location near famous attractions</li>
            <li>24/7 personalized concierge service</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            To redefine luxury and hospitality, creating an unforgettable
            experience for every guest.
          </p>
        </div>

        <div className="about-section">
          <h2>Contact Us</h2>
          <div className="contact-box">
            <p>📍 Hotel Lotus, Udupi-Bharat,<br></br> 576101</p>
            <p>📞 +91 8796541239</p>
            <p>📧 hotelLotus.in</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
