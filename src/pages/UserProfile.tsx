import React, { useState } from "react";
import "./UserProfile.css";

interface UserProfileProps {
  avatarUrl: string;
  name: string;
  email: string;
  phone?: string;
  bio?: string;
}

export default function UserProfile({
  avatarUrl,
  name,
  email,
  phone,
  bio = "",
}: UserProfileProps) {
  const [editableBio, setEditableBio] = useState(bio);
  const [isEditing, setIsEditing] = useState(false);

  const handleBioChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditableBio(e.target.value);
  };

  const toggleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  return (
    <section className="user-profile">
      <div className="profile-avatar">
        <img src={avatarUrl} alt={`${name}'s avatar`} />
      </div>
      <div className="profile-details">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-email">{email}</p>
        {phone && <p className="profile-phone">📞 {phone}</p>}

        <div className="profile-bio-section">
          <label htmlFor="bio" className="bio-label">
            Bio:
          </label>
          {isEditing ? (
            <textarea
              id="bio"
              className="bio-textarea"
              value={editableBio}
              onChange={handleBioChange}
              rows={4}
            />
          ) : (
            <p className="profile-bio">{editableBio || "No bio provided."}</p>
          )}
          <button className="edit-bio-btn" onClick={toggleEdit}>
            {isEditing ? "Save" : "Edit Bio"}
          </button>
        </div>
      </div>
    </section>
  );
}
