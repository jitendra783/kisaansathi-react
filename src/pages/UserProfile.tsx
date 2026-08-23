import { useState, useEffect } from "react";
import "./UserProfile.css";
import { FaPencilAlt } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";
import { KisaanAPI } from "../api/kisanService";

interface UserProfileData {
  avatar: string | null;
  name: string;
  email: string;
  phone?: string;
  bio?: string;
  language?: string;
}

const languageOptions = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "mr", label: "मराठी" },
  { value: "ta", label: "தமிழ்" },
  { value: "te", label: "తెలుగు" },
  { value: "bn", label: "বাংলা" },
];

export default function UserProfile() {
  const { language, setLanguage, t } = useLanguage();
  const [data, setData] = useState<UserProfileData>({
    name: "",
    email: "",
    phone: "",
    bio: "",
    avatar: "",
    language,
  });

  const [editableBio, setEditableBio] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [languageLoading, setLanguageLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const email = localStorage.getItem("userEmail") || "";
      const response = await KisaanAPI.getUserDetails(email);

      if (response.error || !response.data) {
        console.error("Failed to load user details");
        return;
      }

      const profile = response.data as Record<string, any>;
      const preferredLanguage = profile.language || localStorage.getItem("preferredLanguage") || "en";
      const updatedProfile: UserProfileData = {
        avatar: profile.avatar ?? "",
        name: profile.name ?? "",
        email: profile.email ?? localStorage.getItem("userEmail") ?? "",
        phone: profile.phone ?? "",
        bio: profile.bio ?? "",
        language: preferredLanguage,
      };

      setData(updatedProfile);
      setEditableBio(profile.bio || "");
      setLanguage(preferredLanguage as any);
      localStorage.setItem("preferredLanguage", preferredLanguage);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const saveBio = async () => {
    setLoading(true);
    try {
      const response = await KisaanAPI.updateUser({ bio: editableBio });

      if (!response.error) {
        setData((prev) => ({ ...prev, bio: editableBio }));
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating bio:", error);
    }
    setLoading(false);
  };

  const handleLanguageChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLanguage = event.target.value as typeof language;
    setData((prev) => ({ ...prev, language: nextLanguage }));
    setLanguage(nextLanguage);
    localStorage.setItem("preferredLanguage", nextLanguage);

    setLanguageLoading(true);

    try {
      await KisaanAPI.updateUser({ language: nextLanguage });
    } catch (error) {
      console.error("Error updating language:", error);
    } finally {
      setLanguageLoading(false);
    }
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
      const response = await KisaanAPI.updateAvatar(formData);
      const result = response.data as Record<string, any> | undefined;
      setData((prev) => ({ ...prev, avatar: result?.avatar ?? prev.avatar }));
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

        <div className="profile-language-section">
          <label className="bio-label">{t("profile.language")}:</label>
          <div className="language-select-wrap">
            <select
              className="language-select"
              value={data.language || language}
              onChange={handleLanguageChange}
              disabled={languageLoading}
            >
              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="profile-bio-section">
          <label className="bio-label">{t("profile.bio")}:</label>

          {isEditing ? (
            <textarea
              className="bio-textarea"
              value={editableBio}
              onChange={(e) => setEditableBio(e.target.value)}
              rows={4}
            />
          ) : (
            <p className="profile-bio">{data.bio || t("profile.noBio")}</p>
          )}

          <button className="edit-bio-btn" onClick={toggleEdit} disabled={loading}>
            {isEditing ? t("profile.save") : t("profile.editBio")}
          </button>
        </div>
      </div>
    </section>
  );
}
