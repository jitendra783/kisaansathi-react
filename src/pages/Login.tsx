import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { login as loginUser } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser({ email, password });

      if (res.error) {
        setError(res.message || t("auth.loginFailed"));
        return;
      }

      const payload = (res.data ?? {}) as Record<string, any>;
      const rawUser = payload.user ?? payload.data?.user ?? payload.data ?? payload;
      const userData = {
        id: rawUser.id ?? rawUser._id ?? rawUser.userId ?? email,
        name: rawUser.name ?? rawUser.fullName ?? rawUser.username ?? email.split("@")[0],
        email: rawUser.email ?? email,
        avatar: rawUser.avatar ?? rawUser.profileImage ?? rawUser.image ?? undefined,
      };

      const token = payload.token ?? payload.data?.token ?? payload.accessToken ?? localStorage.getItem("authToken") ?? undefined;
      login(userData, token);
      navigate("/profile");
    } catch (err) {
      console.error("Login error:", err);
      setError(t("auth.loginFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>{t("auth.loginTitle")}</h2>

        {error && <p className="auth-error">{error}</p>}

        <label>
          {t("auth.email")}:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
          />
        </label>

        <label>
          {t("auth.password")}:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>

        <button type="submit" className="auth-submit-btn" disabled={loading}>
          {loading ? t("auth.loggingIn") : t("auth.login")}
        </button>

        <p>
          {t("auth.noAccount")} {" "}
          <a href="/signup" className="auth-link">
            {t("auth.signup")}
          </a>
        </p>
      </form>
    </div>
  );
}
