import type { MediaInfo, Platform } from "./media";

export interface ExtractRequest {
  url: string;
}

export interface ExtractResponse {
  success: true;
  data: MediaInfo;
}

export interface DownloadRequest {
  url: string;
  filename?: string;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: number;
    message: string;
    retryAfter?: number;
  };
}

export type ApiResponse = ExtractResponse | ErrorResponse;

export interface SupportedPlatformsResponse {
  platforms: {
    id: Platform;
    name: string;
    slug: string;
  }[];
}

export interface HealthResponse {
  status: "ok" | "degraded" | "down";
  cobalt: boolean;
  timestamp: string;
}
