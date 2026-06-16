import React from "react";
import { Link } from "react-router-dom";
import { FaBriefcase } from "react-icons/fa";

const Home = () => {
  return (
    <div className="home_page">
      {/* Logo */}
      <div className="logo">
        <FaBriefcase className="icon" />
        <h2>JobPortal</h2>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <h1>Find Your Dream Job</h1>

        <p>
          Connect with top companies and discover opportunities that match your
          skills.
        </p>

        <div className="hero-buttons">
          <Link to="/jobs">
            <button className="browse-btn">Browse Jobs</button>
          </Link>

          <Link to="/register">
            <button className="register-btn">Get Started</button>
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats-section">
        <div className="stat-card">
          <h2>1000+</h2>
          <p>Jobs</p>
        </div>

        <div className="stat-card">
          <h2>500+</h2>
          <p>Companies</p>
        </div>

        <div className="stat-card">
          <h2>10K+</h2>
          <p>Candidates</p>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <h2>Start Your Career Journey</h2>

        <Link to="/register">
          <button className="cta-btn">Join Now</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
