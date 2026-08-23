import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserProfile from "./UserProfile";
import { getProfile, logout } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import "./Auth.css";

export default function ProfileWrapper() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { logout: clearAuth } = useAuth();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getProfile();

        if (res.error) {
          if (res.status === 401) {
            setError(t("profile.sessionExpired"));
            clearAuth();
            setTimeout(() => navigate("/login"), 2000);
            return;
          }

          setError(res.message || t("profile.sessionExpired"));
          return;
        }

        const data = res.data as Record<string, any>;
        if (!data || Object.keys(data).length === 0) {
          setError("User not found");
          return;
        }

        setUser(data);
      } catch (err) {
        console.error("Error fetching user details:", err);
        setError(t("profile.sessionExpired"));
      } finally {
        setLoading(false);
      }
    };

    void fetchUser();
  }, [clearAuth, navigate, t]);

  const handleLogout = async () => {
    await logout();
    clearAuth();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
        <p>{t("profile.loadingUser")}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-error">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <>
      <UserProfile {...user} />

      <div className="profile-menu-row" aria-label="Profile menu">
        <button type="button" className="profile-menu-item" onClick={() => navigate("/profile")}>
          <span className="profile-menu-item__icon">⚙️</span>
          <span>{t("profile.settings")}</span>
        </button>

        <button type="button" className="profile-menu-item" onClick={() => window.alert(t("common.version"))}>
          <span className="profile-menu-item__icon">📦</span>
          <span>{t("profile.version")}</span>
        </button>

        <button type="button" className="profile-menu-item" onClick={() => navigate("/login")}>
          <span className="profile-menu-item__icon">🔐</span>
          <span>{t("profile.login")}</span>
        </button>
      </div>

      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <button className="logout-btn" onClick={handleLogout}>
          {t("profile.logout")}
        </button>
      </div>
    </>
  );
}
