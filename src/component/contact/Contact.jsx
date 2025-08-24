import "./contact.css";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-wrapper">
      <div className="contact-card">
        
        {/* Left Info Section */}
        <div className="contact-info">
          <h2>Contact Info</h2>
          <div className="info-item">
            <FaMapMarkerAlt />
            <p>Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156</p>
          </div>
          <div className="info-item">
            <FaEnvelope />
            <p>kkghosh0099@gmail.com</p>
          </div>
          <div className="info-item">
            <FaPhoneAlt />
            <p>+91 9007062180</p>
          </div>
          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
          </div>
        </div>

        {/* Right Form Section */}
        <div className="contact-form">
          <h2>Send a Message</h2>
          <form>
            <div className="input-row">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>
            <div className="input-row">
              <input type="email" placeholder="Email Address" />
              <input type="text" placeholder="Mobile Number" />
            </div>
            <textarea placeholder="Write your message here..." rows="5"></textarea>
            <button type="submit">Send</button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
