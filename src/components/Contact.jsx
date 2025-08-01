import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  return (
    <footer className="footer-section" id="Contact">
      <div className="footer-cta">
        <h2 className="footer-heading">Let's Design Together</h2>
        <p className="footer-description">
          Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in.
          Aliquet donec morbi convallis pretium.
        </p>
        <div className="footer-input-group">
          <input
            type="email"
            placeholder="Enter Your Email"
            className="footer-input"
          />
          <button
            className="footer-button"
            onClick={() => window.location.href = "#Home"}
          >
            Contact Me
          </button>
        </div>
      </div>

      <div className="footer-content">
        <img src="Logo.png" alt="Logo" height="50" className="footer-logo" />
        <h5 className="footer-brand">FAWZIUIUX</h5>

        <div className="footer-links">
          {[
            { name: "Home", href: "#Home" },
            { name: "About Me", href: "#About" },
            { name: "Services", href: "#Services" },
            { name: "Projects", href: "#Projects" },
            { name: "Testimonials", href: "#Testimonials" },
            { name: "Contact", href: "#Contact" },
          ].map(({ name, href }) => (
            <a key={name} href={href} className="footer-link">
              {name}
            </a>
          ))}
        </div>

        <div className="footer-icons">
          <a href="#" className="social-icon"><FaFacebookF /></a>
          <a href="#" className="social-icon"><FaTwitter /></a>
          <a href="#" className="social-icon"><FaInstagram /></a>
          <a href="#" className="social-icon"><FaLinkedinIn /></a>
        </div>

        <small className="footer-copy">
          © 2023 <span className="footer-highlight">FawziUiUx</span> All Rights Reserved, Inc.
        </small>
      </div>
    </footer>
  );
};

export default Contact;
