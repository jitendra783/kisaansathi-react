import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export const getSchemes = (
  page: number,
  limit: number
): Promise<ApiResponse<any>> => {
  return KisaanAPI.getSchemes(page, limit);
};

export const getScheme = (
  id: number
): Promise<ApiResponse<any>> => {
  return KisaanAPI.getScheme(id);
};