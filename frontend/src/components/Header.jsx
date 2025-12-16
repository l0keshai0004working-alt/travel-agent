// src/components/Header.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="app-header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">✈️</span>
          <span className="logo-text">Itineria</span>
        </div>
        <nav className="nav-links">
          {!isAuthenticated ? (
            <>
              <a href="/login" className="nav-link">Log in</a>
              <a href="/signup" className="nav-btn">Sign up</a>
            </>
          ) : (
            <button onClick={handleLogout} className="nav-btn">Log out</button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
