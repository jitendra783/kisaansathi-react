import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export interface CommunityPostRequest {
  title: string;
  content: string;
  image?: string;
}

export interface CommentRequest {
  postId: number;
  comment: string;
}

export const getPosts = (): Promise<ApiResponse<any>> =>
  KisaanAPI.getPosts();

export const createPost = (
  data: CommunityPostRequest
): Promise<ApiResponse<any>> =>
  KisaanAPI.createPost(data);

export const updatePost = (
  id: number,
  data: CommunityPostRequest
): Promise<ApiResponse<any>> =>
  KisaanAPI.updatePost(id, data);

export const deletePost = (
  id: number
): Promise<ApiResponse<any>> =>
  KisaanAPI.deletePost(id);

export const createComment = (
  data: CommentRequest
): Promise<ApiResponse<any>> =>
  KisaanAPI.createComment(data);

export const deleteComment = (
  id: number
): Promise<ApiResponse<any>> =>
  KisaanAPI.deleteComment(id);