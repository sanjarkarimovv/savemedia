export type Locale = "uz" | "ru" | "en";

export interface DownloadHistoryItem {
  id: string;
  url: string;
  platform: string;
  title: string;
  thumbnail?: string;
  downloadedAt: string;
}
