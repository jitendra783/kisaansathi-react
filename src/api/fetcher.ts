// src/api/fetcher.ts

import { API_BASE_URL } from "../Config";

export interface ApiResponse<T = any> {
  error: boolean;
  status: number;
  message?: string;
  data?: T;
}

export async function apiFetch<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {

  const url = `${API_BASE_URL}${path}`;

  console.log("====================================");
  console.log("API URL :", url);
  console.log("====================================");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  const token = localStorage.getItem("authToken");

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {

    const response = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        ...(options.headers || {}),
      },
    });

    console.log("Status :", response.status);

    const body = await response.json();

    console.log("Response :", body);

    if (!response.ok) {
      return {
        error: true,
        status: response.status,
        message:
          body?.Message ||
          body?.message ||
          body?.error?.description ||
          "Request Failed",
        data: body,
      };
    }

    return {
      error: false,
      status: response.status,
      message: body?.message,
      data: body?.data ?? body,
    };

  } catch (error) {

    console.error("FETCH ERROR");
    console.error(error);

    return {
      error: true,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch",
    };
  }
}