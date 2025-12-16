// src/pages/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header.jsx";
import "../styles/landing.css";

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    navigate("/dashboard");
    return null;
  }

  return (
    <div className="landing-page">
      <Header />
      <main className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Plan Your Perfect Journey with AI
          </h1>
          <p className="hero-subtitle">
            Itineria helps you build personalized travel itineraries with AI-assisted planning. 
            Discover destinations, create day-by-day plans, and get smart recommendations tailored to your preferences.
          </p>
          <div className="hero-actions">
            <button onClick={() => navigate("/signup")} className="btn-primary">
              Get Started Free
            </button>
            <button onClick={() => navigate("/login")} className="btn-secondary">
              Log in
            </button>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🤖</span>
              <h3>AI-Powered</h3>
              <p>Smart suggestions based on your travel style</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📍</span>
              <h3>Custom Itineraries</h3>
              <p>Personalized day-by-day travel plans</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💬</span>
              <h3>Interactive Chat</h3>
              <p>Conversational planning experience</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
