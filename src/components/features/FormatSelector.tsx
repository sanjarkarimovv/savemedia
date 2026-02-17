"use client";

import { useTranslations } from "next-intl";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MediaFormat } from "@/types/media";

interface FormatSelectorProps {
  formats: MediaFormat[];
  selected: MediaFormat;
  onSelect: (format: MediaFormat) => void;
}

export function FormatSelector({ formats, selected, onSelect }: FormatSelectorProps) {
  const t = useTranslations("result");

  const videoFormats = formats.filter(
    (f) => !["mp3", "ogg", "wav", "opus", "m4a", "aac"].includes(f.format)
  );
  const audioFormats = formats.filter(
    (f) => ["mp3", "ogg", "wav", "opus", "m4a", "aac"].includes(f.format)
  );

  return (
    <div className="space-y-2">
      {videoFormats.length > 0 && audioFormats.length > 0 && (
        <Tabs defaultValue="video" className="w-full">
          <TabsList className="w-full">
            <TabsTrigger value="video" className="flex-1">
              {t("video")}
            </TabsTrigger>
            <TabsTrigger value="audio" className="flex-1">
              {t("audio")}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      )}

      <div className="flex flex-wrap gap-2">
        {formats.map((format, i) => (
          <button
            key={i}
            onClick={() => onSelect(format)}
            className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
              selected === format
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:border-primary/50"
            }`}
          >
            {format.quality}
            {format.size && (
              <span className="ml-1 text-xs opacity-70">({format.size})</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
