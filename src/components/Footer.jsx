// Footer.jsx
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt
} from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Link logo */}
        <div className="footer-brand">
          <h3>CineHub</h3>
          <p>Your gateway to great movies.</p>
        </div>

        {/* Middle Links */}
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/browse">Browse</Link>
          <Link to="/favourite">Favourites</Link>
          <Link to="/terms">Terms</Link>
        </div>

        {/* Right Links Contact + Socials */}
        <div className="footer-social">
          <a href="tel:+27832722408" className="footer-contact">
            <FaPhoneAlt /> +27 83 272 2408
          </a>

          <div className="social-icons">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} CineHub. All rights reserved.
      </p>
    </footer>
  );
}



