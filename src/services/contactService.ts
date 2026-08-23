import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export interface ContactRequest {
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
}

export const contactUs = (
  data: ContactRequest
): Promise<ApiResponse<any>> => {
  return KisaanAPI.contactUs(data);
};