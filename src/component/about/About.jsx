import "./about.css";
import Button from "../Button";
function About() {
  return (
    <div className="about-container">
      <div className="about-wrapper">
        <div className="about-image" data-aos="fade-right">
          <img src="src/assets/out.jpg" alt="Guest House" />
        </div>
        <div className="about-content">
          <p className="about-title" data-aos="fade-up">
            ABOUT US <span></span>
          </p>
          <h2
            className="about-heading"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            The Best Holidays Start Here!
          </h2>
          <h4
            className="about-description"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            Embark on a tranquil journey at our Kingsukh Guest House, enveloped
            by the scenic allure of Biharinath Hill, Baranti Hill, Susunia Hill,
            Joychandi Hill, Garhpanchkot, Baranti Dam, Maithon Dam, and the
            captivating Panchat Dam. Revel in the embrace of comfort, relish
            delightful meals, and unwind in our verdant garden oasis. Your ideal
            retreat beckons, promising a harmonious blend of nature's beauty and
            heartfelt hospitality. Explore the hidden gems of Purulia, creating
            memories that linger long after your stay.
          </h4>
          <h4 className="about-link">
            <a href="https://www.google.com/maps/place/Kingsukh+Guest+House/@23.5862406,86.8597371,17z/data=!4m6!3m5!1s0x39f6e3fdd3ff9ebb:0x517a57e3f93c1807!8m2!3d23.5863324!4d86.8597904!16s%2Fg%2F11srygxjp6?entry=ttu">
              Address: Beside Barshal Water Tank, Manpur, Barhanti, West Bengal
              723156
            </a>
          </h4>
          <h4 className="contact">
            <a href="https://api.whatsapp.com/send?phone=919007062180">
              Contact us: +91 9007062180
            </a>
          </h4>
          <div className="btn" >
            <Button />
          </div>
        </div>
      </div>
    </div>
  );
}
export default About;
