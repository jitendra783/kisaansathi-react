import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";
import { API_BASE_URL } from "../Config.js";

export default function Signup() {
  const navigate = useNavigate();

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
      setError("Passwords do not match.");
      return;
    }

    // MUST MATCH your Go backend register payload
    const payload = {
      name: name,
      phone: phone,
      password: password,
      email: email,
      district: district,
      role: "farmer",       // default
      language: "hindi",    // default
      soil_type: "",        // empty
      bio: "",
      avatar: "",
      lat: 0,
      lng: 0,
    };

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/v1/user/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        setError(errData?.message || "Registration failed");
        throw new Error("Signup error");
      }

      navigate("/login");
    } catch (err) {
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form" noValidate>
        <h2>Create a KisaanSathi Account</h2>

        {error && <p className="auth-error">{error}</p>}

        <label>
          Full Name:
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <label>
          Email:
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label>
          Phone Number:
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>

        <label>
          District:
          <input type="text" required value={district} onChange={(e) => setDistrict(e.target.value)} />
        </label>

        <label>
          Password:
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        <label>
          Confirm Password:
          <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </label>

        <button type="submit" className="signup-submit-btn" disabled={loading}>
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        <p>
          Already have an account?{" "}
          <a href="/login" className="signup-link">Login</a>
        </p>
      </form>
    </div>
  );
}
