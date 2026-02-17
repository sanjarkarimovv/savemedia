import type { CobaltRequest, CobaltResponse } from "./types";
import type { MediaInfo, MediaFormat, Platform } from "@/types/media";
import { detectPlatform } from "@/lib/validators/url";

const COBALT_API_URL = process.env.COBALT_API_URL || "http://localhost:9000";

export async function extractMedia(
  url: string,
  options?: Partial<CobaltRequest>
): Promise<MediaInfo> {
  const body: CobaltRequest = {
    url,
    videoQuality: options?.videoQuality || "1080",
    audioFormat: options?.audioFormat || "mp3",
    filenameStyle: options?.filenameStyle || "pretty",
    downloadMode: options?.downloadMode || "auto",
    ...options,
  };

  const response = await fetch(`${COBALT_API_URL}/`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data: CobaltResponse = await response.json();

  if (data.status === "error") {
    const errorMessages: Record<string, string> = {
      "error.api.fetch.empty": "This content is not available. The post may be private or require login.",
      "error.api.fetch.rate": "Too many requests. Please try again later.",
      "error.api.content.video.unavailable": "This video is unavailable.",
      "error.api.content.video.live": "Live streams cannot be downloaded. Please wait until the stream ends.",
      "error.api.content.video.age": "This video is age-restricted. YouTube cookies are required to download it.",
      "error.api.content.video.region": "This video is not available in your region.",
      "error.api.content.post.unavailable": "This post is unavailable or has been deleted.",
      "error.api.content.post.private": "This post is private and cannot be downloaded.",
    };
    const msg = errorMessages[data.error.code] || data.error.code;
    throw new CobaltError(msg, response.status >= 400 ? response.status : 400);
  }

  if (!response.ok) {
    throw new CobaltError(
      `Cobalt API error: ${response.status}`,
      response.status
    );
  }

  return transformResponse(data, url);
}

function transformResponse(response: CobaltResponse, sourceUrl: string): MediaInfo {
  const platform = detectPlatform(sourceUrl) || "instagram";

  switch (response.status) {
    case "tunnel":
    case "redirect": {
      const format = guessFormatFromFilename(response.filename);
      return {
        platform,
        type: format.isAudio ? "audio" : "video",
        title: cleanFilename(response.filename),
        formats: [
          {
            quality: "best",
            format: format.ext,
            url: response.status === "tunnel" ? response.url : response.url,
          },
        ],
        sourceUrl,
      };
    }

    case "picker": {
      const formats: MediaFormat[] = response.picker.map((item, i) => ({
        quality: item.type === "video" ? "video" : "original",
        format: item.type === "video" ? "mp4" : "jpg",
        url: item.url,
      }));

      if (response.audio) {
        formats.push({
          quality: "audio",
          format: "mp3",
          url: response.audio,
        });
      }

      return {
        platform,
        type: response.picker.length > 1 ? "gallery" : "video",
        title: `${platform} media`,
        thumbnail: response.picker[0]?.thumb,
        formats,
        sourceUrl,
      };
    }

    case "error":
      throw new CobaltError(
        response.error.code || "Unknown error",
        400
      );
  }
}

function guessFormatFromFilename(filename: string): {
  ext: string;
  isAudio: boolean;
} {
  const ext = filename.split(".").pop()?.toLowerCase() || "mp4";
  const audioExts = ["mp3", "ogg", "wav", "opus", "m4a", "aac"];
  return { ext, isAudio: audioExts.includes(ext) };
}

function cleanFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .trim();
}

export class CobaltError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "CobaltError";
  }
}

export async function checkCobaltHealth(): Promise<boolean> {
  try {
    const response = await fetch(COBALT_API_URL, {
      method: "GET",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
