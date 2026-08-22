import React, { useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiBell, FiSearch, FiUser } from "react-icons/fi";
import "./Navbar.css";

const links = [
  { path: "/", label: "Home" },
  { path: "/mandi", label: "Mandi" },
  { path: "/weather", label: "Weather" },
  { path: "/soilhealth", label: "Soil" },
  { path: "/schemes", label: "Schemes" },
  { path: "/social", label: "Community" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

const searchData = [
  { label: "Weather", route: "/weather" },
  { label: "Mandi Bhav", route: "/mandi" },
  { label: "Government Schemes", route: "/schemes" },
  { label: "Soil Health", route: "/soilhealth" },
  { label: "Community", route: "/social" },
  { label: "Advisors", route: "/advisors" },
  { label: "AI Assistant", route: "/assistant" },
];

interface SearchItem {
  label: string;
  route: string;
}

interface SearchBoxProps {
  className?: string;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  filteredItems: SearchItem[];
  handleSearchNavigate: (route: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({
  className = "",
  search,
  setSearch,
  filteredItems,
  handleSearchNavigate,
}) => {
  return (
    <div className={`navbar-search ${className}`}>
      <span className="search-icon">
        <FiSearch />
      </span>

      <input
        type="text"
        placeholder="Search crops, mandi, schemes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && filteredItems.length > 0) {
            handleSearchNavigate(filteredItems[0].route);
          }
        }}
      />

      {filteredItems.length > 0 && (
        <div className="search-dropdown">
          {filteredItems.map((item) => (
            <button
              key={item.route}
              className="search-item"
              type="button"
              onClick={() => handleSearchNavigate(item.route)}
            >
              <FiSearch />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const close = () => setOpen(false);

  const filteredItems = useMemo(() => {
    if (!search.trim()) return [];

    return searchData.filter((item) =>
      item.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleSearchNavigate = (route: string) => {
    navigate(route);
    setSearch("");
    close();
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="brand" onClick={close}>
          <img
            src="/images/logo.png"
            alt="KisaanSathi"
            className="brand-logo"
          />

          <div className="brand-text">
            <span className="brand-title">
              Kisaan<span>Sathi</span>
            </span>

            <span className="brand-subtitle">
              Smart Farming Companion
            </span>
          </div>
        </Link>
      </div>

      <div
        className={`nav-menu ${open ? "open" : ""}`}
        id="primary-navigation"
      >
        <SearchBox
          className="mobile-search"
          search={search}
          setSearch={setSearch}
          filteredItems={filteredItems}
          handleSearchNavigate={handleSearchNavigate}
        />

        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={close}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="right">
        <SearchBox
          className="desktop-search"
          search={search}
          setSearch={setSearch}
          filteredItems={filteredItems}
          handleSearchNavigate={handleSearchNavigate}
        />

        <button
          className="icon"
          type="button"
          aria-label="Notifications"
        >
          <FiBell />
        </button>

        <Link
          to="/profile"
          className="profile-link"
          onClick={close}
          aria-label="Profile"
        >
          <div className="navbar-profile-avatar">
            <FiUser />
          </div>
        </Link>
      </div>

      <button
        className={`hamburger ${open ? "active" : ""}`}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle menu"
        aria-controls="primary-navigation"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}