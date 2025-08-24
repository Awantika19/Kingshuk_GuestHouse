
import { FaHeart, FaGem, FaStar, FaFacebook, FaYoutube } from "react-icons/fa";

import { BsShieldCheck } from "react-icons/bs";
import "./room.css";
import Button from "../Button";

function Room() {
  return (
    <div className="room-section">
            <h5>OUR LIVING ROOM</h5>
            <h2>The Most Memorable Rest Time Starts Here.</h2>
            <div className="room-cards">
              <div className="room-card" data-aos="fade-up">
                <img src="src/assets/small.jpg" alt="Cozy Haven Room" />
                <div className="icons">
                  <FaHeart className="icon" />
                  <FaGem className="icon" />
                  <BsShieldCheck className="icon" />
                </div>
                <h3>Cozy Haven Room</h3>
                <p>
                  Escape to comfort in our Cozy Haven Room, a snug retreat designed
                  for intimate relaxation.
                </p>
                <p className="price">
                  Starting from <strong>Rs. 1000/night</strong>
                </p>
                <button className="book-btn">BOOK NOW</button>
              </div>
    
              <div
                className="room-card"
                data-aos="fade-up"
                data-aos-duration="3000"
              >
                <img src="src/assets/room1.jpg" alt="Spacious Serenity Suite" />
                <div className="icons">
                  <FaHeart className="icon" />
                  <FaGem className="icon" />
                  <BsShieldCheck className="icon" />
                </div>
                <h3>Spacious Serenity Suite</h3>
                <p>
                  Indulge in luxury and ample space in our Spacious Serenity Suite,
                  where tranquility meets roomy elegance.
                </p>
                <p className="price">
                  Starting from <strong>Rs. 1500/night</strong>
                </p>
                <button className="book-btn">BOOK NOW</button>
              </div>
            </div>
          </div>
  );
}

export default Room;