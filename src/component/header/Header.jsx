import AOS from "aos";
import React, { useEffect, useState } from "react";
import Button from "../Button";
import "./header.css";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="header">
      {/* Navbar */}
      <div className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-bar">
          <div className="logo">
            <a href="https://api.whatsapp.com/send?phone=919007062180">
              <span>Kingshuk Guest House</span>
            </a>
          </div>
        </div>

        {/* Hamburger */}
        <div className={`menu-icon ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Nav Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Rooms</li>
          <li>Gallery</li>
          <li>Contact</li>
        </ul>

        <div className="nav-btn-book">
            <Button />
        </div>
        
      </div>

      {/* Hero Section */}
      <div className="hero-text" data-aos="fade-up">
        <p>Simple – Unique – Friendly</p>
        <h1>
          Make Yourself At Home <br /> In Our <span>Guest House.</span>
        </h1>
      </div>

      {/* Booking Box */}
      <div className="Booking">
        <button>BOOK NOW</button>
      </div>
    </div>
  );
}

export default Header;
