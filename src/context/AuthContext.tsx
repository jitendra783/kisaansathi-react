import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { KisaanAPI } from "../api/kisanService";

// Define the user type (can expand later)
type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
} | null;

type AuthContextType = {
  user: User;
  login: (userData: Exclude<User, null>, token?: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);

  // Load user from localStorage on refresh and sync with backend if a token exists.
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const token = localStorage.getItem("authToken");
    const email = localStorage.getItem("userEmail");

    if (!token || !email) {
      return;
    }

    void KisaanAPI.getUserDetails(email)
      .then((response) => {
        if (response.error || !response.data) {
          return;
        }

        const serverUser = response.data as Record<string, any>;
        const mergedUser = {
          id: serverUser.id ?? serverUser._id ?? email,
          name: serverUser.name ?? serverUser.fullName ?? "Farmer",
          email: serverUser.email ?? email,
          avatar: serverUser.avatar ?? serverUser.profileImage ?? undefined,
        };

        setUser(mergedUser);
        localStorage.setItem("user", JSON.stringify(mergedUser));
        localStorage.setItem("userName", mergedUser.name);
      })
      .catch((error) => {
        console.warn("Unable to sync auth user from backend.", error);
      });
  }, []);

  // Save user when login
  const login = (userData: Exclude<User, null>, token?: string) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("userName", userData.name);
    localStorage.setItem("userEmail", userData.email);

    if (token) {
      localStorage.setItem("authToken", token);
    }
  };

  // Clear user when logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("authToken");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook for easy access
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}