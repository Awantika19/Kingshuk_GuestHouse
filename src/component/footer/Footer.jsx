
import "./footer.css";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import {
  FaMapMarkerAlt,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
        <div className="footer-container">
          {/* Left Info Section */}
          <div className="footer-section">
            <h2 className="footer-title">
              Kingsukh
              <br />
              Guest
              <br />
              House
            </h2>
            <p className="footer-desc">
              Discover a world of comfort, luxury, and adventure as you explore
              our curated selection of hotels, making every moment of your
              getaway truly extraordinary.
            </p>
            <button className="book-btn">BOOK NOW</button>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>QUICK LINKS</h3>
            <ul>
              <li>Browse Destinations</li>
              <li>Special Offers & Packages</li>
              <li>Room Types & Amenities</li>
              <li>Customer Reviews & Ratings</li>
              <li>Travel Tips & Guides</li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3>OUR SERVICES</h3>
            <ul>
              <li>Concierge Assistance</li>
              <li>Flexible Booking Options</li>
              <li>Airport Transfers</li>
              <li>Wellness & Recreation</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h3>CONTACT US</h3>
            <p>
              <FaMapMarkerAlt className="icon" /> Address: Beside Barshal Water
              Tank, Manpur, Barhanti, West Bengal 723156
            </p>
            <p>kkghosh0099@gmail.com</p>
            <p>+91 9007062180</p>
            <div className="social-icons">
              <FaFacebook className="social-icon" />
              <FaInstagram className="social-icon" />
              <FaYoutube className="social-icon" />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>Copyright © 2024 Kingsukh Guest House. All rights reserved.</p>
        </div>
      </footer>
  );
} 
export default Footer;