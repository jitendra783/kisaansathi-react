// src/Config.ts

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8008";

const APP_NAME =
  import.meta.env.VITE_APP_NAME || "KisaanSathi";

console.log("=================================");
console.log("APP_NAME:", APP_NAME);
console.log("API_BASE_URL:", API_BASE_URL);
console.log("=================================");

export {
  API_BASE_URL,
  APP_NAME,
};