import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export interface FeedbackRequest {
  name?: string;
  email?: string;
  rating: number;
  message: string;
}

export const submitFeedback = (
  data: FeedbackRequest
): Promise<ApiResponse<any>> =>
  KisaanAPI.submitFeedback(data);