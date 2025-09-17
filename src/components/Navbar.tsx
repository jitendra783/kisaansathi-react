import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Logo = "/images/logo.png";

// main nav links
const navLinks = [
  { to: "/mandi", label: "Mandi Bhav" },
  { to: "/social", label: "Social" },
  { to: "/advisors", label: "Advisors" },
  { to: "/schemes", label: "Schemes" },
];

export default function Navbar() {
  const location = useLocation();

  // later this can come from context / API
  const user = {
    name: "Jitendra",
    avatar: "/images/profile.jpg", // fallback to placeholder if not available
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Main Navigation">
      {/* Left: Logo + App name */}
      <div className="navbar-left">
        <Link to="/" className="navbar-home-link" aria-label="KisaanSathi Home">
          <img src={Logo} alt="Kisaan Sathi Logo" className="banner-img" />
          <h1 className="navbar-appname">KisaanSathi</h1>
        </Link>
      </div>

      {/* Right: Navigation links + Profile */}
      <div className="navbar-right">
        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-link ${
                location.pathname === link.to ? "active" : ""
              }`}
              aria-current={location.pathname === link.to ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Profile Circle */}
        <Link to="/profile" className="navbar-profile" aria-label="Profile">
          <img
            src={user.avatar || "https://via.placeholder.com/40"}
            alt={user.name}
            className="profile-img"
          />
        </Link>
      </div>
    </nav>
  );
}
