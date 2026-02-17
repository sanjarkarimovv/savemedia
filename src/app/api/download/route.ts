import { NextRequest, NextResponse } from "next/server";

const MIME_TYPES: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  ogg: "audio/ogg",
  wav: "audio/wav",
  opus: "audio/opus",
  m4a: "audio/mp4",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
};

function getMimeType(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase() || "";
  return MIME_TYPES[ext] || "application/octet-stream";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  const filename = searchParams.get("filename");

  if (!url) {
    return NextResponse.json(
      { success: false, error: { code: 400, message: "Missing url parameter" } },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "SaveMedia/1.0",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: { code: response.status, message: "Download failed" } },
        { status: response.status }
      );
    }

    const headers = new Headers();

    // Determine content type: from response, or guess from filename
    const downloadName = filename || "download.mp4";
    const contentType =
      response.headers.get("content-type") || getMimeType(downloadName);
    headers.set("Content-Type", contentType);

    const contentLength = response.headers.get("content-length");
    if (contentLength) headers.set("Content-Length", contentLength);

    headers.set(
      "Content-Disposition",
      `attachment; filename="${encodeURIComponent(downloadName)}"`
    );

    return new NextResponse(response.body, {
      status: 200,
      headers,
    });
  } catch (err) {
    console.error("Download proxy error:", err);
    return NextResponse.json(
      { success: false, error: { code: 502, message: "Failed to fetch media" } },
      { status: 502 }
    );
  }
}
