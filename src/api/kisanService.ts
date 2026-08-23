// src/api/kisanService.ts

import { apiFetch } from "./fetcher";

export const KisaanAPI = {
  // =========================
  // Authentication
  // =========================

  signup: (data: unknown) =>
    apiFetch("/v1/user/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: unknown) =>
    apiFetch("/v1/user/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),


  logout: () =>
    apiFetch("/v1/user/logout", {
      method: "POST",
    }),

  refreshToken: (data: unknown) =>
    apiFetch("/v1/user/refresh-token", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  forgotPassword: (data: unknown) =>
    apiFetch("/v1/user/forgot-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  resetPassword: (data: unknown) =>
    apiFetch("/v1/user/reset-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  changePassword: (data: unknown) =>
    apiFetch("/v1/user/change-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getUserDetails: (email: string) =>
    apiFetch(`/v1/user/details?email=${encodeURIComponent(email)}`),

  updateUser: (data: unknown) =>
    apiFetch("/v1/user/update", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  updateAvatar: (data: FormData) =>
    apiFetch("/v1/user/avatar", {
      method: "PUT",
      body: data,
      headers: {},
    }),

  // =========================
  // Home
  // =========================

  getHome: () => apiFetch("/v1/home/"),

  getDashboard: () => apiFetch("/v1/home/dashboard"),

  // =========================
  // Mandi
  // =========================

  getMandiBhav: () => apiFetch("/v1/mandibhav"),

  // accepts optional query string (e.g. "search=foo&state=MP&sort=name")
  getMandiPrices: (query?: string) => apiFetch(`/v1/mandi/prices${query ? `?${query}` : ""}`),

  getCropPrices: (crop: string) =>
    apiFetch(`/v1/mandi/crop/${crop}`),

  getStatePrices: (state: string) =>
    apiFetch(`/v1/mandi/state/${state}`),

  getDistrictPrices: (district: string) =>
    apiFetch(`/v1/mandi/district/${district}`),

  getTrendingPrices: () =>
    apiFetch("/v1/mandi/trending"),

  getPriceComparison: (
    crop: string,
    market: string
  ) =>
    apiFetch(`/v1/mandi/compare/${crop}/${market}`),

  // =========================
  // Crop
  // =========================

  getCrops: () =>
    apiFetch("/v1/crop/"),

  getCrop: (id: number) =>
    apiFetch(`/v1/crop/${id}`),

  createCrop: (data: unknown) =>
    apiFetch("/v1/crop/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateCrop: (id: number, data: unknown) =>
    apiFetch(`/v1/crop/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  deleteCrop: (id: number) =>
    apiFetch(`/v1/crop/${id}`, {
      method: "DELETE",
    }),

  getCropSeason: () =>
    apiFetch("/v1/crop/season"),

  getRecommendedCrops: () =>
    apiFetch("/v1/crop/recommended"),

  // =========================
// Soil
// =========================

getSoilTypes: () =>
  apiFetch("/v1/soil/types"),

getSoilReport: () =>
  apiFetch("/v1/soil/report"),

createSoilTest: (data: unknown) =>
  apiFetch("/v1/soil/test", {
    method: "POST",
    body: JSON.stringify(data),
  }),

getSoilRecommendation: () =>
  apiFetch("/v1/soil/recommendation"),
  // =========================
  // Scheme
  // =========================

 getSchemes: (
  page: number = 1,
  limit: number = 10
) =>
  apiFetch(
    `/v1/scheme/?page=${page}&limit=${limit}`
  ),

getScheme: (id: number) =>
  apiFetch(`/v1/scheme/${id}`),

getEligibleSchemes: () =>
  apiFetch("/v1/scheme/eligible/"),

getStateSchemes: () =>
  apiFetch("/v1/scheme/state/"),

  // =========================
  // Feed
  // =========================

  getFeeds: () =>
    apiFetch("/v1/feed/"),

  // =========================
  // Video
  // =========================

  getVideos: () =>
    apiFetch("/v1/video/"),

  getVideo: (id: number) =>
    apiFetch(`/v1/video/${id}`),

  getVideosByCategory: (category: string) =>
    apiFetch(`/v1/video/category/${category}`),

  // =========================
  // Banner
  // =========================

  getBanners: () =>
    apiFetch("/v1/banner/"),

  // =========================
  // Community
  // =========================

  getPosts: () =>
    apiFetch("/v1/community/posts"),

  createPost: (data: unknown) =>
    apiFetch("/v1/community/post", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updatePost: (id: number, data: unknown) =>
    apiFetch(`/v1/community/post/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  deletePost: (id: number) =>
    apiFetch(`/v1/community/post/${id}`, {
      method: "DELETE",
    }),

  createComment: (data: unknown) =>
    apiFetch("/v1/community/comment", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  deleteComment: (id: number) =>
    apiFetch(`/v1/community/comment/${id}`, {
      method: "DELETE",
    }),

  likePost: (data: unknown) =>
    apiFetch("/v1/community/like", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  sharePost: (data: unknown) =>
    apiFetch("/v1/community/share", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // =========================
  // Expert
  // =========================

  getExperts: () =>
    apiFetch("/v1/expert/"),

  getExpert: (id: number) =>
    apiFetch(`/v1/expert/${id}`),

  bookConsultation: (data: unknown) =>
    apiFetch("/v1/expert/book", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getConsultationHistory: () =>
    apiFetch("/v1/expert/appointments"),

  // =========================
  // Feedback
  // =========================

  submitFeedback: (data: unknown) =>
    apiFetch("/v1/feedback/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getFeedbacks: () =>
    apiFetch("/v1/feedback/"),

  // =========================
  // FAQ
  // =========================

  getFAQs: () =>
    apiFetch("/v1/faq/"),

  getFAQ: (id: number) =>
    apiFetch(`/v1/faq/${id}`),

  getFAQsByCategory: (category: string) =>
    apiFetch(`/v1/faq/category/${category}`),

  // =========================
  // Contact
  // =========================

  contactUs: (data: unknown) =>
    apiFetch("/v1/contact/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getContactInfo: () =>
    apiFetch("/v1/contact/info"),
  // =========================
// Weather
// =========================

getCurrentWeather: (lat: number, lng: number) =>
  apiFetch(
    `/v1/weather/current?lat=${lat}&lng=${lng}`
  ),

getForecast: (lat: number, lng: number) =>
  apiFetch(
    `/v1/weather?lat=${lat}&lng=${lng}`
  ),

getHourlyForecast: (lat: number, lng: number) =>
  apiFetch(
    `/v1/weather/hourly?lat=${lat}&lng=${lng}`
  ),

getWeeklyForecast: (lat: number, lng: number) =>
  apiFetch(
    `/v1/weather/weekly?lat=${lat}&lng=${lng}`
  ),

getWeatherAlerts: (lat: number, lng: number) =>
  apiFetch(
    `/v1/weather/alerts?lat=${lat}&lng=${lng}`
  ),

getRainfall: (lat: number, lng: number) =>
  apiFetch(
    `/v1/weather/rainfall?lat=${lat}&lng=${lng}`
  ),

getAirQuality: (lat: number, lng: number) =>
  apiFetch(
    `/v1/weather/airquality?lat=${lat}&lng=${lng}`
  ),
};
