import React from "react";
import { useNavigate } from "react-router-dom";
import UserProfile from "./UserProfile";

export default function ProfileWrapper() {
  const navigate = useNavigate();

  const user = {
    avatarUrl: "https://example.com/avatar.jpg",
    name: "Ram Kumar",
    email: "ram.kumar@example.com",
    phone: "+91 9876543210",
    bio: "Experienced farmer and agricultural advisor passionate about sustainable farming.",
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken"); // Remove auth token or your auth logic
    navigate("/login"); // Redirect to login page
  };

  return (
    <>
      <UserProfile {...user} />
      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </>
  );
}
