import { KisaanAPI } from "../api/kisanService";
import type { LanguageCode } from "../context/LanguageContext";

export type ThemeMode = "light" | "dark";

export interface UserPreferences {
  language: LanguageCode;
  theme: ThemeMode;
}

const defaultPreferences: UserPreferences = {
  language: "en",
  theme: "light",
};

const normalizeLanguage = (value?: string | null): LanguageCode => {
  const supported: LanguageCode[] = ["en", "hi", "mr", "ta", "te", "bn"];
  return value && supported.includes(value as LanguageCode)
    ? (value as LanguageCode)
    : "en";
};

const normalizeTheme = (value?: string | null): ThemeMode => {
  return value === "dark" ? "dark" : "light";
};

const readLocalPreferences = (): UserPreferences => {
  const savedLanguage = localStorage.getItem("preferredLanguage");
  const savedTheme = localStorage.getItem("theme");

  return {
    language: normalizeLanguage(savedLanguage || defaultPreferences.language),
    theme: normalizeTheme(savedTheme || defaultPreferences.theme),
  };
};

const writeLocalPreferences = (preferences: UserPreferences) => {
  localStorage.setItem("preferredLanguage", preferences.language);
  localStorage.setItem("theme", preferences.theme);
};

export async function loadUserPreferences(): Promise<UserPreferences> {
  const fallback = readLocalPreferences();
  const token = localStorage.getItem("authToken");
  const email = localStorage.getItem("userEmail");

  if (!token || !email) {
    return fallback;
  }

  try {
    const response = await KisaanAPI.getUserDetails(email);
    const payload = response.data as Record<string, any> | undefined;

    if (!response.error && payload) {
      const language = normalizeLanguage(payload.language ?? payload.preferredLanguage ?? fallback.language);
      const theme = normalizeTheme(payload.theme ?? fallback.theme);
      const nextPreferences = { language, theme };
      writeLocalPreferences(nextPreferences);
      return nextPreferences;
    }
  } catch (error) {
    console.warn("Failed to load user preferences from backend; using local storage fallback.", error);
  }

  return fallback;
}

export async function saveUserPreferences(
  updates: Partial<UserPreferences>
): Promise<UserPreferences> {
  const current = readLocalPreferences();
  const nextPreferences: UserPreferences = {
    language: normalizeLanguage(updates.language ?? current.language),
    theme: normalizeTheme(updates.theme ?? current.theme),
  };

  writeLocalPreferences(nextPreferences);

  const token = localStorage.getItem("authToken");
  if (!token) {
    return nextPreferences;
  }

  try {
    const userData = JSON.parse(localStorage.getItem("user") || "{}") as Record<string, any>;
    const response = await KisaanAPI.updateUser({
      ...userData,
      language: nextPreferences.language,
      theme: nextPreferences.theme,
    });

    if (!response.error && response.data) {
      const updatedUser = response.data as Record<string, any>;
      const serverLanguage = normalizeLanguage(
        updatedUser.language ?? updatedUser.preferredLanguage ?? nextPreferences.language
      );
      const serverTheme = normalizeTheme(updatedUser.theme ?? nextPreferences.theme);
      const persistedPreferences = {
        language: serverLanguage,
        theme: serverTheme,
      };

      writeLocalPreferences(persistedPreferences);
      return persistedPreferences;
    }
  } catch (error) {
    console.warn("Failed to save user preferences to backend; values remain stored locally.", error);
  }

  return nextPreferences;
}
