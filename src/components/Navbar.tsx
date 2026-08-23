import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiSearch, FiUser } from "react-icons/fi";
import "./Navbar.css";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { logout as logoutUserSession } from "../services/authService";
import { saveUserPreferences } from "../services/userPreferencesService";

const languageOptions = [
  { value: "en", label: "EN" },
  { value: "hi", label: "हिं" },
  { value: "mr", label: "मर" },
  { value: "ta", label: "த" },
  { value: "te", label: "తెలు" },
  { value: "bn", label: "বাংলা" },
] as const;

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
  t: (key: string, fallback?: string) => string;
}

const SearchBox: React.FC<SearchBoxProps> = ({
  className = "",
  search,
  setSearch,
  filteredItems,
  handleSearchNavigate,
  t,
}) => {
  return (
    <div className={`navbar-search ${className}`}>
      <span className="search-icon">
        <FiSearch />
      </span>

      <input
        type="text"
        placeholder={t("auth.searchPlaceholder")}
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
  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : false;
  });
  const { language, t } = useLanguage();
  const { user, logout: clearAuth } = useAuth();
  const [notifications, setNotifications] = useState(() => [
    { id: 1, title: t("common.weatherAlert"), message: t("common.weatherAlertMessage"), unread: true },
    { id: 2, title: t("common.schemeUpdate"), message: t("common.schemeUpdateMessage"), unread: true },
    { id: 3, title: t("common.mandiUpdate"), message: t("common.mandiUpdateMessage"), unread: false },
  ]);

  const navigate = useNavigate();
  const isLoggedIn = Boolean(user || localStorage.getItem("authToken"));
  const userName = user?.name || localStorage.getItem("userName") || t("common.guestUser");
  const userEmail = user?.email || localStorage.getItem("userEmail") || t("common.guestEmail");

  useEffect(() => {
    document.body.classList.toggle("dark-theme", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    void saveUserPreferences({
      theme: darkMode ? "dark" : "light",
      language,
    });
  }, [darkMode, language]);

  const links = useMemo(
    () => [
      { path: "/", label: t("nav.home") },
      { path: "/mandi", label: t("nav.mandi") },
      { path: "/weather", label: t("nav.weather") },
      { path: "/soilhealth", label: t("nav.soil") },
      { path: "/schemes", label: t("nav.schemes") },
      { path: "/social", label: t("nav.community") },
      { path: "/about-us", label: "About Us" },
      { path: "/contact", label: "Contact Us" },
    ],
    [t]
  );

  const searchData = useMemo(
    () => [
      { label: t("nav.weather"), route: "/weather" },
      { label: t("common.mandiBhav"), route: "/mandi" },
      { label: t("common.governmentSchemes"), route: "/schemes" },
      { label: t("common.soilHealth"), route: "/soilhealth" },
      { label: t("nav.community"), route: "/social" },
      { label: t("common.advisors"), route: "/advisors" },
      { label: t("common.aiAssistant"), route: "/assistant" },
    ],
    [t]
  );

  const close = () => setOpen(false);

  const filteredItems = useMemo(() => {
    if (!search.trim()) return [];

    return searchData.filter((item) =>
      item.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, searchData]);

  const handleSearchNavigate = (route: string) => {
    navigate(route);
    setSearch("");
    close();
  };

  const handleProfileAction = async (action: "settings" | "version" | "auth" | "notifications") => {
    if (action === "settings") {
      setSettingsOpen(true);
      setNotificationsOpen(false);
      return;
    }

    if (action === "version") {
      window.alert(t("common.version"));
      return;
    }

    if (action === "notifications") {
      setNotificationsOpen(true);
      setSettingsOpen(false);
      return;
    }

    setProfileOpen(false);

    if (isLoggedIn) {
      await logoutUserSession();
      clearAuth();
      navigate("/login");
      return;
    }

    navigate("/login");
  };

  const closeProfileDrawer = () => {
    setProfileOpen(false);
    setSettingsOpen(false);
    setNotificationsOpen(false);
  };

  const unreadCount = notifications.filter((item) => item.unread).length;
  const markAllAsRead = () => setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));

  return (
    <>
      {profileOpen && (
        <div className="profile-drawer-overlay" onClick={closeProfileDrawer} />
      )}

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
              {t("common.smartFarmingCompanion")}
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
          t={t}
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
          t={t}
        />

        <button
          type="button"
          className="profile-link"
          onClick={() => {
            setProfileOpen((prev) => !prev);
            if (settingsOpen) setSettingsOpen(false);
            if (notificationsOpen) setNotificationsOpen(false);
          }}
          aria-label={t("nav.profile")}
          style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0 }}
        >
          <div className="navbar-profile-avatar">
            <FiUser />
          </div>
        </button>
      </div>

      <button
        className={`hamburger ${open ? "active" : ""}`}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t("nav.home")}
        aria-controls="primary-navigation"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>

      <aside className={`profile-drawer ${profileOpen ? "open" : ""}`}>
        {!settingsOpen && !notificationsOpen ? (
          <>
            <div className="profile-drawer__welcome-row">
              <span>{t("profile.welcome")}</span>
              <button type="button" className="profile-drawer__edit" onClick={() => navigate("/profile")}>{t("profile.editProfile")}</button>
            </div>

            <div className="profile-drawer__header">
              <div className="profile-drawer__user-info">
                <div className="profile-drawer__avatar">{userName.charAt(0).toUpperCase()}</div>
                <div>
                  <h3>{userName}</h3>
                  <p>{userEmail}</p>
                </div>
              </div>

              <button type="button" className="profile-drawer__close" onClick={closeProfileDrawer} aria-label={t("profile.back")}>
                ×
              </button>
            </div>

            <div className="profile-drawer__status-wrap">
              <span className={`profile-drawer__status ${isLoggedIn ? "logged-in" : "guest"}`}>
                {isLoggedIn ? t("profile.loggedIn") : t("profile.guest")}
              </span>
            </div>

            <div className="profile-drawer__section-label">{t("profile.account")}</div>
            <div className="profile-drawer__divider" />

            <div className="profile-drawer__body">
              <button type="button" className="profile-drawer__item" onClick={() => handleProfileAction("settings")}>
                <span>⚙️</span>
                <span>{t("profile.settings")}</span>
              </button>

              <button type="button" className="profile-drawer__item" onClick={() => handleProfileAction("version")}>
                <span>📦</span>
                <span>{t("profile.version")}</span>
              </button>

              <button type="button" className="profile-drawer__item" onClick={() => handleProfileAction("notifications")}>
                <span>🔔</span>
                <span>{t("profile.notifications")}</span>
                {unreadCount > 0 && <span className="profile-drawer__badge">{unreadCount}</span>}
              </button>
            </div>

            <div className="profile-drawer__footer">
              <button type="button" className="profile-drawer__auth" onClick={() => handleProfileAction("auth")}>
                <span>{isLoggedIn ? "🚪" : "🔐"}</span>
                <span>{isLoggedIn ? t("profile.logout") : t("profile.login")}</span>
              </button>
            </div>
          </>
        ) : settingsOpen ? (
          <>
            <div className="profile-drawer__settings-header">
              <button type="button" className="profile-drawer__back" onClick={() => setSettingsOpen(false)}>← {t("profile.back")}</button>
              <button type="button" className="profile-drawer__close" onClick={closeProfileDrawer} aria-label={t("profile.back")}>×</button>
            </div>

            <div className="profile-drawer__section-label">{t("profile.preferences")}</div>
            <div className="profile-drawer__divider" />

            <div className="profile-drawer__settings-body">
              <div className="profile-drawer__setting-row">
                <div>
                  <div className="profile-drawer__setting-label">{t("profile.appearance")}</div>
                  <div className="profile-drawer__setting-subtext">{darkMode ? t("profile.darkMode") : t("profile.lightMode")}</div>
                </div>

                <button
                  type="button"
                  className={`profile-drawer__toggle ${darkMode ? "active" : ""}`}
                  onClick={() => setDarkMode((prev) => !prev)}
                  aria-label={t("profile.appearance")}
                >
                  <span />
                </button>
              </div>

              <div className="profile-drawer__setting-row">
                <div>
                  <div className="profile-drawer__setting-label">{t("profile.language")}</div>
                  <div className="profile-drawer__setting-subtext">{languageOptions.find((option) => option.value === language)?.label ?? "English"}</div>
                </div>
              </div>
            </div>

            <div className="profile-drawer__footer">
              <button type="button" className="profile-drawer__auth" onClick={() => handleProfileAction("auth")}>
                <span>{isLoggedIn ? "🚪" : "🔐"}</span>
                <span>{isLoggedIn ? t("profile.logout") : t("profile.login")}</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="profile-drawer__settings-header">
              <button type="button" className="profile-drawer__back" onClick={() => setNotificationsOpen(false)}>← {t("profile.back")}</button>
              <button type="button" className="profile-drawer__close" onClick={closeProfileDrawer} aria-label={t("profile.back")}>×</button>
            </div>

            <div className="profile-drawer__section-label">{t("profile.notifications")}</div>
            <div className="profile-drawer__divider" />

            <div className="profile-drawer__notifications-header">
              <span>{t("profile.unread")}</span>
              <span className="profile-drawer__badge large">{unreadCount}</span>
            </div>

            <div className="profile-drawer__notifications-body">
              {notifications.length === 0 ? (
                <div className="profile-drawer__empty">{t("profile.noNewNotifications")}</div>
              ) : (
                notifications.map((item) => (
                  <div key={item.id} className={`profile-drawer__notification ${item.unread ? "unread" : ""}`}>
                    <div className="profile-drawer__notification-title-row">
                      <strong>{item.title}</strong>
                      {item.unread && <span className="profile-drawer__dot" />}
                    </div>
                    <p>{item.message}</p>
                  </div>
                ))
              )}
            </div>

            <div className="profile-drawer__footer">
              <button type="button" className="profile-drawer__auth secondary" onClick={markAllAsRead}>
                {t("profile.markAllAsRead")}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}