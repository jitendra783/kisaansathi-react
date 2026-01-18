import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserProfile from "./UserProfile";
import { API_BASE_URL } from "../Config.js";
import "./Auth.css";

export default function ProfileWrapper() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (token === null) {   // only if token is missing completely
  console.warn("Token not set yet, continuing without auth...");
}

    fetch(`${API_BASE_URL}/v1/user/details`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          if (res.status === 401) {
            setError("Session expired. Login again.");
            localStorage.removeItem("authToken");
            setTimeout(() => navigate("/login"), 2000);
            return;
          }
          setError("Failed to fetch user");
          throw new Error(`API error ${res.status}`);
        }

        const data = await res.json();
        if (!data || Object.keys(data).length === 0) {
          setError("User not found");
          throw new Error("Empty user data");
        }

        setUser(data);
      })
      .catch((err) => {
        console.error("Error fetching user details:", err);
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
        <p>Loading user details...</p>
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
      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </>
  );
}
