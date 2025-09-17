import { Link } from "react-router-dom";
import {
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaFacebook,
} from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* All sections at the top */}
      <div className="footer-sections">
        <div className="footer-section">
          <h4>Terms and Policies</h4>
          <Link to="/terms">Terms of Use</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/hyperlink-policy">Hyperlink Policy</Link>
          <Link to="/website-policies">Website Policies</Link>
          <Link to="/content-policies">Content Policies</Link>
          <Link to="/contingency-plan">Contingency Plan</Link>
          <Link to="/data-sharing">Data Sharing Policy</Link>
        </div>
        <div className="footer-section">
          <h4>About</h4>
          <Link to="/about">About</Link>
          <Link to="/about-us">About Us</Link>
          <Link to="/sitemap">Sitemap</Link>
        </div>
        <div className="footer-section">
          <h4>Resources</h4>
          <Link to="/fees">Fees and User Charges</Link>
          <Link to="/act-rules-policies">Act, Rules and Policies</Link>
          <Link to="/permit-fees">Permit Fees and Period</Link>
          <Link to="/manual">Manual</Link>
          <Link to="/homologation">Homologation</Link>
        </div>
        <div className="footer-section">
          <h4>Need Help</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">Frequently Asked Questions</Link>
          <Link to="/web-info-manager">Web Information Manager</Link>
          <Link to="/calendar">Calendar</Link>
        </div>
      </div>
      {/* Social media icons below sections */}
      <div className="footer-social">
        <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
        <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
        <a href="https://www.youtube.com/channel/UCVWgJZMI7M9A4Spvvyb6Mzg" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
        <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
      </div>
      {/* Copyright below icons */}
      <div className="footer-copy">
        ©2025 Kisaan Sathi Private Limited. All rights reserved.
      </div>
    </footer>
  );
}