import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export const getMandiPrices = (params?: { search?: string; state?: string; sort?: string; view?: string; }): Promise<ApiResponse<any>> => {
  if (!params) return KisaanAPI.getMandiPrices();
  const qs = new URLSearchParams();
  if (params.search) qs.set("search", params.search);
  if (params.state) qs.set("state", params.state);
  if (params.sort) qs.set("sort", params.sort);
  if (params.view) qs.set("view", params.view);
  return KisaanAPI.getMandiPrices(qs.toString());
};

export const getPriceComparison = (
  crop: string,
  market: string
): Promise<ApiResponse<any>> => {
  return KisaanAPI.getPriceComparison(crop, market);
};