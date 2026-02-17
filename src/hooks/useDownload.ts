"use client";

import { useState, useCallback } from "react";

const MIME_TYPES: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  ogg: "audio/ogg",
  wav: "audio/wav",
  m4a: "audio/mp4",
  jpg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
};

interface DownloadState {
  isDownloading: boolean;
  progress: number;
  error: string | null;
}

export function useDownload() {
  const [state, setState] = useState<DownloadState>({
    isDownloading: false,
    progress: 0,
    error: null,
  });

  const download = useCallback(async (url: string, filename?: string) => {
    setState({ isDownloading: true, progress: 0, error: null });

    try {
      const downloadName = filename || "download.mp4";
      const proxyUrl = `/api/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(downloadName)}`;

      const response = await fetch(proxyUrl);

      if (!response.ok) {
        throw new Error(`Download failed: ${response.status}`);
      }

      const contentLength = response.headers.get("content-length");
      const total = contentLength ? parseInt(contentLength, 10) : 0;

      // Get MIME type from filename extension
      const ext = downloadName.split(".").pop()?.toLowerCase() || "mp4";
      const mimeType = MIME_TYPES[ext] || "application/octet-stream";

      if (!response.body) {
        const blob = await response.blob();
        triggerDownload(new Blob([blob], { type: mimeType }), downloadName);
        setState({ isDownloading: false, progress: 100, error: null });
        return;
      }

      const reader = response.body.getReader();
      const chunks: Uint8Array[] = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        chunks.push(value);
        received += value.length;

        if (total > 0) {
          const pct = Math.min(Math.round((received / total) * 100), 99);
          setState((prev) => ({ ...prev, progress: pct }));
        } else {
          // No content-length — show indeterminate-style progress
          const fakePct = Math.min(90, Math.round((received / (received + 500000)) * 100));
          setState((prev) => ({ ...prev, progress: fakePct }));
        }
      }

      // Merge chunks into single blob with correct MIME type
      const blob = new Blob(chunks, { type: mimeType });
      triggerDownload(blob, downloadName);

      setState({ isDownloading: false, progress: 100, error: null });
    } catch (err) {
      setState({
        isDownloading: false,
        progress: 0,
        error: err instanceof Error ? err.message : "Download failed",
      });
    }
  }, []);

  return { ...state, download };
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();

  // Clean up after short delay
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 100);
}
