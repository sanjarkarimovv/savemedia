export type Platform =
  | "instagram"
  | "youtube"
  | "tiktok"
  | "twitter"
  | "pinterest";

export type MediaType = "video" | "audio" | "image" | "gallery";

export interface MediaFormat {
  quality: string;
  format: string;
  size?: string;
  url: string;
}

export interface MediaInfo {
  platform: Platform;
  type: MediaType;
  title: string;
  thumbnail?: string;
  duration?: string;
  author?: string;
  formats: MediaFormat[];
  sourceUrl: string;
}

export interface PlatformInfo {
  id: Platform;
  name: string;
  icon: string;
  slug: string;
  supportedTypes: MediaType[];
}

export const PLATFORMS: PlatformInfo[] = [
  {
    id: "instagram",
    name: "Instagram",
    icon: "instagram",
    slug: "instagram-downloader",
    supportedTypes: ["video", "image", "gallery"],
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: "youtube",
    slug: "youtube-downloader",
    supportedTypes: ["video", "audio"],
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: "music",
    slug: "tiktok-downloader",
    supportedTypes: ["video", "audio"],
  },
  {
    id: "twitter",
    name: "Twitter / X",
    icon: "twitter",
    slug: "twitter-video-downloader",
    supportedTypes: ["video", "image"],
  },
  {
    id: "pinterest",
    name: "Pinterest",
    icon: "pin",
    slug: "pinterest-downloader",
    supportedTypes: ["video", "image"],
  },
];
