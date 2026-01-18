import React, { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <a className="navbar-home-link" href="/">
          <img src="/images/logo.png" className="banner-img" alt="Logo" />
          <span className="navbar-appname">KisaanSathi</span>
        </a>
      </div>
      {/* Hamburger menu - only visible on mobile */}
      <button
        className="navbar-toggle"
        aria-label="Toggle navigation"
        onClick={() => setNavOpen((o) => !o)}
      >
        &#9776;
      </button>
      <div className={`navbar-links${navOpen ? " show" : ""}`}>
        {/* links */}
        <a className="navbar-link" href="/">Home</a>
        <a className="navbar-link" href="/mandi">Mandi Bhav</a>
        <a className="navbar-link" href="/weather">Weather</a>
        <a className="navbar-link" href="/schemes">Schemes</a>
        <a className="navbar-link" href="/advisors">Advisors</a>
        {/* more links if needed */}
      </div>
      <div className="navbar-right">
        <a className="navbar-profile" href="/profile">
          <img className="profile-img" src="/images/profile.jpg" alt="Profile" />
        </a>
      </div>
    </nav>
  );
}
