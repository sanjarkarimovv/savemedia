import { z } from "zod/v4";

const PLATFORM_PATTERNS = [
  /instagram\.com/,
  /tiktok\.com/,
  /youtube\.com|youtu\.be/,
  /twitter\.com|x\.com/,
  /pinterest\.com|pin\.it/,
] as const;

export const urlSchema = z.object({
  url: z
    .url("Please enter a valid URL")
    .refine(
      (url) => PLATFORM_PATTERNS.some((regex) => regex.test(url)),
      "This platform is not supported"
    ),
});

export type UrlInput = z.infer<typeof urlSchema>;

export function detectPlatform(
  url: string
): "instagram" | "youtube" | "tiktok" | "twitter" | "pinterest" | null {
  if (/instagram\.com/.test(url)) return "instagram";
  if (/youtube\.com|youtu\.be/.test(url)) return "youtube";
  if (/tiktok\.com/.test(url)) return "tiktok";
  if (/twitter\.com|x\.com/.test(url)) return "twitter";
  if (/pinterest\.com|pin\.it/.test(url)) return "pinterest";
  return null;
}
