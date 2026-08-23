import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { useLanguage } from "../context/LanguageContext";
import { signup } from "../services/authService";

export default function Signup() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError(t("auth.passwordMismatch"));
      return;
    }

    // MUST MATCH your Go backend register payload
    const payload = {
      name,
      phone,
      password,
      email,
      district,
      role: "farmer",
      language: "en",
      soil_type: "",
      bio: "",
      avatar: "",
      lat: 0,
      lng: 0,
    };

    try {
      setLoading(true);

      const response = await signup(payload);

      if (response.error) {
        setError(response.message || t("auth.registrationFailed"));
        return;
      }

      navigate("/login");
    } catch (err) {
      console.error("Signup error:", err);
      setError("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form" noValidate>
        <h2>{t("auth.signupTitle")}</h2>

        {error && <p className="auth-error">{error}</p>}

        <label>
          {t("contact.fullName")}:
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <label>
          {t("auth.email")}:
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label>
          {t("auth.phoneNumber")}:
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>

        <label>
          {t("auth.district")}:
          <input type="text" required value={district} onChange={(e) => setDistrict(e.target.value)} />
        </label>

        <label>
          {t("auth.password")}:
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        <label>
          {t("auth.confirmPassword")}:
          <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </label>

        <button type="submit" className="signup-submit-btn" disabled={loading}>
          {loading ? t("auth.signingUp") : t("auth.signup")}
        </button>

        <p>
          {t("auth.alreadyHaveAccount")} {" "}
          <a href="/login" className="signup-link">{t("auth.login")}</a>
        </p>
      </form>
    </div>
  );
}
