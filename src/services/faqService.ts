import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export const getFAQs = (): Promise<ApiResponse<any>> =>
  KisaanAPI.getFAQs();

export const getFAQ = (
  id: number
): Promise<ApiResponse<any>> =>
  KisaanAPI.getFAQ(id);