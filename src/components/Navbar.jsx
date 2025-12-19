import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AuthModal from "./AuthModal";
import "./Navbar.css";

export default function Navbar() {
  const [showAuth, setShowAuth] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Check login status
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(user);
  }, []);

  // 🚪 Logout handling
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          🎬 <span>CineHub</span>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/browse">Browse</Link></li>
          <li><Link to="/favourite">Favourites</Link></li>
          <li><Link to="/about">About</Link></li>

          {currentUser ? (
            <>
              {/* Logged-in user */}
              <li className="nav-user">
                👋 {currentUser.email}
              </li>
              <li>
                <button className="login-btn" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <button className="login-btn" onClick={() => setShowAuth(true)}>
                Login / Sign Up
              </button>
            </li>
          )}
        </ul>
      </nav>

      {/*Auth Modal */}
      <AuthModal
        isOpen={showAuth}
        onClose={() => {
          setShowAuth(false);
          // refresh user after login/signup
          const user = JSON.parse(localStorage.getItem("currentUser"));
          setCurrentUser(user);
        }}
      />
    </>
  );
}




