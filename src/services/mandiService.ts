import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export const getMandiPrices = (): Promise<ApiResponse<any>> => {
  return KisaanAPI.getMandiPrices();
};

export const getPriceComparison = (
  crop: string,
  market: string
): Promise<ApiResponse<any>> => {
  return KisaanAPI.getPriceComparison(crop, market);
};