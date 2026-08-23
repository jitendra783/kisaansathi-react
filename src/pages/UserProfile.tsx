import React, { useState, useEffect } from "react";
import "./UserProfile.css";
import { API_BASE_URL } from "../Config.js";
import { FaPencilAlt } from "react-icons/fa";

interface UserProfileData {
  avatar: string | null;
  name: string;
  email: string;
  phone?: string;
  bio?: string;
}

export default function UserProfile() {
  const [data, setData] = useState<UserProfileData>({
    name: "",
    email: "",
    phone: "",
    bio: "",
    avatar: "",
  });

  const [editableBio, setEditableBio] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch Profile on Mount
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/v1/user/details`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });

      if (!res.ok) {
        console.error("Failed to load user details");
        return;
      }

      const profile = await res.json();
      setData(profile);
      setEditableBio(profile.bio || "");
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const saveBio = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/v1/user/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({ bio: editableBio }),
      });

      if (res.ok) {
        setData((prev) => ({ ...prev, bio: editableBio }));
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating bio:", error);
    }
    setLoading(false);
  };

  const toggleEdit = () => {
    if (isEditing) saveBio();
    else setIsEditing(true);
  };

  const handleAvatarEdit = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      const res = await fetch(`${API_BASE_URL}/v1/user/avatar`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: formData,
      });

      const result = await res.json();

      // Backend should return base64 OR file URL
      setData((prev) => ({ ...prev, avatar: result.avatar }));
    } catch (error) {
      console.error("Error uploading avatar:", error);
    }
  };

  return (
    <section className="user-profile">
      <div className="profile-avatar-wrapper">
        <div className="profile-avatar">

          {data.avatar ? (
            <img src={data.avatar} alt="avatar" />
          ) : (
            <div className="avatar-placeholder">No Image</div>
          )}

          <label htmlFor="avatar-upload" className="avatar-edit-button">
            <FaPencilAlt />
          </label>

          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            onChange={handleAvatarEdit}
            style={{ display: "none" }}
          />
        </div>
      </div>

      <div className="profile-details">
        <h2 className="profile-name">{data.name}</h2>
        <p className="profile-email">{data.email}</p>
        {data.phone && <p className="profile-phone">📞 {data.phone}</p>}

        <div className="profile-bio-section">
          <label className="bio-label">Bio:</label>

          {isEditing ? (
            <textarea
              className="bio-textarea"
              value={editableBio}
              onChange={(e) => setEditableBio(e.target.value)}
              rows={4}
            />
          ) : (
            <p className="profile-bio">{data.bio || "No bio added"}</p>
          )}

          <button className="edit-bio-btn" onClick={toggleEdit} disabled={loading}>
            {isEditing ? "Save" : "Edit Bio"}
          </button>
        </div>
      </div>
    </section>
  );
}
