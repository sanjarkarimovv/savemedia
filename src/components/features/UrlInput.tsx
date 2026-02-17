"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ClipboardPaste, Search, Loader2 } from "lucide-react";
import { detectPlatform } from "@/lib/validators/url";
import { motion, AnimatePresence } from "framer-motion";

interface UrlInputProps {
  onSubmit: (url: string) => void;
  isLoading?: boolean;
}

const platformColors: Record<string, string> = {
  instagram: "text-pink-500",
  youtube: "text-red-500",
  tiktok: "text-foreground",
  twitter: "text-blue-400",
  pinterest: "text-red-600",
};

export function UrlInput({ onSubmit, isLoading = false }: UrlInputProps) {
  const t = useTranslations("hero");
  const [url, setUrl] = useState("");
  const [detectedPlatform, setDetectedPlatform] = useState<string | null>(null);

  useEffect(() => {
    const platform = detectPlatform(url);
    setDetectedPlatform(platform);
  }, [url]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (url.trim()) {
      onSubmit(url.trim());
    }
  }

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        const platform = detectPlatform(text);
        if (platform) {
          onSubmit(text);
        }
      }
    } catch {
      // Clipboard access denied — ignore
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t("placeholder")}
            className={`h-12 text-base ${detectedPlatform ? "pr-24" : "pr-3"}`}
            disabled={isLoading}
          />
          <AnimatePresence>
            {detectedPlatform && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium ${platformColors[detectedPlatform] || ""}`}
              >
                {detectedPlatform.charAt(0).toUpperCase() + detectedPlatform.slice(1)}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-12 w-12 shrink-0"
          onClick={handlePaste}
          disabled={isLoading}
        >
          <ClipboardPaste className="h-4 w-4" />
          <span className="sr-only">{t("paste")}</span>
        </Button>

        <Button
          type="submit"
          size="lg"
          className="h-12 px-6 shrink-0"
          disabled={isLoading || !url.trim()}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Search className="mr-2 h-4 w-4" />
              {t("button")}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
