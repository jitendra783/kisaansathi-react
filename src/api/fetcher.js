// src/api/fetcher.js
import { API_BASE_URL } from "../Config";

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;

  const defaultHeaders = {
    "Content-Type": "application/json",
  };

  // If token exists, add it (but we won't require it)
  const token = localStorage.getItem("authToken");
  if (token && token !== "") {
    defaultHeaders["Authorization"] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers: { ...defaultHeaders, ...(options.headers || {}) },
    });

    // Try to parse body safely
    let text = "";
    try {
      text = await response.text();
    } catch (e) {
      text = "";
    }

    // If not ok, return error object (do not throw)
    if (!response.ok) {
      // try parse json message
      let message = text || `Request failed (${response.status})`;
      try {
        const json = JSON.parse(text || "{}");
        message = json?.message || json?.error || message;
      } catch (e) {
        // ignore parse error
      }
      return { error: true, message, status: response.status };
    }

    // If body empty return empty object
    if (!text) return { error: false, data: null };

    // parse json
    try {
      const json = JSON.parse(text);
      return { error: false, data: json };
    } catch (e) {
      // not json, return raw text
      return { error: false, data: text };
    }
  } catch (err) {
    return { error: true, message: err.message || "Network error" };
  }
}
