import { apiFetch } from "./fetcher";

export const KisaanAPI = {
  signup: (data) =>
    apiFetch("/v1/user/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data) =>
    apiFetch("/v1/user/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getUserDetails: (email) =>
    apiFetch(`/v1/user/details?email=${email}`, {
      method: "GET",
    }),

  getMandiPrices: () => apiFetch("/v1/mandi"),

  getAdvisors: () => apiFetch("/v1/advisors"),
};
