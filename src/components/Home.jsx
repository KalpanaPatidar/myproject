import React from "react";
import "./Home.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Home = () => {
  return (
    <div className="container mt-5 hero-section" id="Home">
      <div className="row align-items-center">
        {/* Left Content */}
        <div className="col-md-6 text-md-start text-center mb-4 mb-md-0 ps-md-5 hero-left">
          <h6 className="mb-1">Hi I am</h6>
          <h5 className="fw-bold" style={{ color: "#FD6F00" }}>Fawzi Sayed</h5>
          <h1 className="fw-bold display-4">UI & UX Designer</h1>
          <p className=" mb-4 desc-text">
            Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in.
            Aliquet donec morbi convallis pretium. Turpis tempus pharetra.
          </p>
          <div className="d-flex gap-3 justify-content-md-start justify-content-center">
            <button className="btn text-white px-4" style={{ backgroundColor: "#FD6F00" }}>
              Hire Me
            </button>
            <button className="btn btn-outline-warning px-4" style={{ borderColor: "#FD6F00", color: "#FD6F00" }}>
              Download CV
            </button>
          </div>
        </div>

        {/* Right Side Image and Social Icons */}
        <div className="col-md-6 d-flex flex-column align-items-center justify-content-center">
          <div className="circle-wrapper fancy-border mb-3 ">
            <img src="/image1.png" alt="Profile" className="profile-image" />
          </div>

          {/* Social Icons Centered */}
          <div className="social-icons d-flex gap-4 fs-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
