export interface CobaltRequest {
  url: string;
  videoQuality?: "144" | "240" | "360" | "480" | "720" | "1080" | "1440" | "2160" | "max";
  audioFormat?: "best" | "mp3" | "ogg" | "wav" | "opus";
  filenameStyle?: "classic" | "pretty" | "basic" | "nerdy";
  downloadMode?: "auto" | "audio" | "mute";
  youtubeVideoCodec?: "h264" | "av1" | "vp9";
  alwaysProxy?: boolean;
}

export type CobaltStatus =
  | "tunnel"
  | "redirect"
  | "picker"
  | "error";

export interface CobaltTunnelResponse {
  status: "tunnel";
  url: string;
  filename: string;
}

export interface CobaltRedirectResponse {
  status: "redirect";
  url: string;
  filename: string;
}

export interface CobaltPickerItem {
  type: "video" | "photo" | "gif";
  url: string;
  thumb?: string;
}

export interface CobaltPickerResponse {
  status: "picker";
  audio?: string;
  audioFilename?: string;
  picker: CobaltPickerItem[];
}

export interface CobaltErrorResponse {
  status: "error";
  error: {
    code: string;
  };
}

export type CobaltResponse =
  | CobaltTunnelResponse
  | CobaltRedirectResponse
  | CobaltPickerResponse
  | CobaltErrorResponse;
