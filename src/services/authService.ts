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

export async function login(
  data: LoginRequest
): Promise<ApiResponse<any>> {
  const res = await KisaanAPI.login(data);

  if (!res.error) {
    const token = (res.data as any)?.data?.token;
    const email = (res.data as any)?.data?.email;

    if (token) {
      localStorage.setItem("authToken", token);
    }

    if (email) {
      localStorage.setItem("userEmail", email);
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
  await KisaanAPI.logout();

  localStorage.removeItem("authToken");
  localStorage.removeItem("userEmail");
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