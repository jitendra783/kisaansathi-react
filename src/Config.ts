// src/config.js
const dev = window.location.hostname === "localhost";

export const API_BASE_URL = dev
  ? "http://localhost:8008" // local Go backend
  : "https://kisaan-backend.onrender.com"; // deployed backend
