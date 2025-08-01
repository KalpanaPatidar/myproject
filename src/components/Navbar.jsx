import React, { useState, useEffect } from 'react';
// Inside App.js or index.js
import './Navbar.css';


const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);

  // Toggle dark/light theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.className = !darkMode ? 'dark-mode' : 'light-mode';
  };

  // Add default theme on load
  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'} px-4`}>
      <a className="navbar-brand fw-bold" href="#Home">
        Fawzi<span style={{ color: "#FD6F00" }}>UI</span>
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navContent"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navContent">
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
          {['Home', 'About', 'Services', 'Projects', 'Testimonials', 'Footer'].map((item, idx) => (
            <li className="nav-item" key={idx}>
              <a className="nav-link" href={`#${item.replace(/\s/g, '')}`}>
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="d-flex align-items-center ms-3">
          {/* Dark Mode Toggle */}
          <button
            className="btn me-2"
            style={{
              color: '#FD6F00',
              border: '2px solid #FD6F00',
              background: 'transparent',
            }}
            onClick={toggleTheme}
          >
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>

          {/* Download CV */}
          <button
            className="btn"
            style={{
              backgroundColor: '#FD6F00',
              color: 'white',
              border: 'none',
            }}
            onClick={() => {
              // Option 1: Show alert
              alert('Downloading CV...');

              // Option 2 (Recommended): Redirect to file download
              // window.open('/cv.pdf'); // Uncomment if /public/cv.pdf exists
            }}
          >
            Download CV
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
