"use client";

import { useEffect, useCallback, useState } from "react";
import { detectPlatform } from "@/lib/validators/url";

export function useClipboard(onUrlDetected?: (url: string) => void) {
  const [clipboardUrl, setClipboardUrl] = useState<string | null>(null);

  const checkClipboard = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && detectPlatform(text)) {
        setClipboardUrl(text);
        onUrlDetected?.(text);
      }
    } catch {
      // Clipboard access denied
    }
  }, [onUrlDetected]);

  useEffect(() => {
    function handleFocus() {
      checkClipboard();
    }

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [checkClipboard]);

  return { clipboardUrl, checkClipboard };
}
