import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

interface LoginRequest {
  email: string;
  password: string;
}

interface SignupRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

function normalizeUserData(rawUser: any, fallbackEmail?: string) {
  const user = rawUser ?? {};

  return {
    id: user.id ?? user._id ?? user.userId ?? fallbackEmail ?? "guest",
    name: user.name ?? user.fullName ?? user.username ?? fallbackEmail?.split("@")[0] ?? "Farmer",
    email: user.email ?? fallbackEmail ?? "",
    avatar: user.avatar ?? user.profileImage ?? user.image ?? undefined,
    phone: user.phone ?? user.mobile ?? undefined,
    language: user.language ?? user.preferredLanguage ?? "en",
  };
}

export async function login(
  data: LoginRequest
): Promise<ApiResponse<any>> {
  const res = await KisaanAPI.login(data);

  if (!res.error) {
    const payload = (res.data ?? {}) as Record<string, any>;
    const token = payload.token ?? payload.data?.token ?? payload.accessToken;
    const rawUser = payload.user ?? payload.data?.user ?? payload.data ?? payload;
    const normalizedUser = normalizeUserData(rawUser, data.email);

    if (token) {
      localStorage.setItem("authToken", token);
    }

    localStorage.setItem("userEmail", normalizedUser.email || data.email);
    localStorage.setItem("userName", normalizedUser.name);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    if (normalizedUser.language) {
      localStorage.setItem("preferredLanguage", normalizedUser.language);
    }
  }

  return res;
}

export async function signup(
  data: SignupRequest
): Promise<ApiResponse<any>> {
  return KisaanAPI.signup(data);
}

export async function logout(): Promise<void> {
  try {
    await KisaanAPI.logout();
  } catch (error) {
    console.warn("Server logout failed; clearing client session anyway.", error);
  }

  localStorage.removeItem("authToken");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userName");
  localStorage.removeItem("user");
}

export async function getProfile(): Promise<ApiResponse<any>> {
  const email = localStorage.getItem("userEmail");

  if (!email) {
    return {
      error: true,
      status: 401,
      message: "User not logged in",
    };
  }

  return KisaanAPI.getUserDetails(email);
}