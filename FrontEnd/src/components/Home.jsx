import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import "../styles/FeaturedHotels.css";


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <h1 className="fade-in">Discover Your Perfect Stay</h1>
          <p className="fade-in delay">Luxury, comfort, and unforgettable experiences await you.</p>
          <button className="btn" onClick={() => navigate("/Bookings")}>Explore Hotels</button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <div className="features">
          {[
            { title: "🏨 Best Hotels", desc: "Handpicked luxurious hotels for your comfort." },
            { title: "💰 Affordable Prices", desc: "Get the best deals with amazing discounts." },
            { title: "🌎 Global Reach", desc: "Find stays in any part of the Bharat." },
          ].map((feature, index) => (
            <div className="feature card" key={index}>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Hotels Section */}
      <section className="featured-hotels">
  <h2>Top Picks for You</h2>
  <div className="hotel-list">
    {[
      {
        img: "https://github.com/Ganapathi09/hotelimg/blob/main/Grand%20Resort.jpg?raw=true",
        title: "Grand Resort",
        desc: "Enjoy a 5-star experience by the beach."
      },
      {
        img: "https://github.com/Ganapathi09/hotelimg/blob/main/Skyline%20Hotel.jpg?raw=true",
        title: "Skyline Hotel",
        desc: "Stay in the heart of the city with a breathtaking view."
      },
      {
        img: "https://github.com/Ganapathi09/hotelimg/blob/main/Paradise%20Retreat.jpg?raw=true",
        title: "Paradise Retreat",
        desc: "Relax and unwind in a tropical paradise."
      }
    ].map((hotel, index) => (
      <div className="hotel-card" key={index}>
        <img src={hotel.img} alt={hotel.title} />
        <h3>{hotel.title}</h3>
        <p>{hotel.desc}</p>
      </div>
    ))}
  </div>
</section>



      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Guests Say</h2>
        <div className="testimonial-list">
          {["⭐⭐⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐⭐"].map((stars, index) => (
            <div className="testimonial" key={index}>
              <p>{stars}</p>
              <p>{["Amazing experience! The hotel was luxurious and the staff was incredibly friendly.", "Great location and affordable prices. Highly recommend!", "I felt like royalty during my stay. Everything was perfect!"][index]}</p>
              <h4>{["- Rajesh", "- Sneha", "- Vikram"][index]}</h4>

            </div>
          ))}
        </div>
      </section>

      {/* Travel Tips Section */}
      <section className="travel-tips">
        <h2>Travel Tips & Guides</h2>
        <div className="tips-list">
          {["✈️ Best Time to Travel", "🧳 Packing Essentials", "🍽️ Top Cuisines to Try"].map((title, index) => (
            <div className="tip-card" key={index}>
              <h3>{title}</h3>
              <p>{["Find out when to visit top destinations for the best experience.", "Make sure you don’t forget these must-have travel items.", "Explore delicious foods from around the world."][index]}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
