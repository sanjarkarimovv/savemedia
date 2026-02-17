"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Loader2, Clock, User } from "lucide-react";
import { FormatSelector } from "./FormatSelector";
import type { MediaInfo, MediaFormat } from "@/types/media";
import { motion } from "framer-motion";

interface ResultCardProps {
  media: MediaInfo;
  onDownload: (format: MediaFormat) => void;
  isDownloading?: boolean;
}

export function ResultCard({ media, onDownload, isDownloading = false }: ResultCardProps) {
  const t = useTranslations("result");
  const [selectedFormat, setSelectedFormat] = useState<MediaFormat>(media.formats[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="w-full max-w-2xl mx-auto overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row">
            {/* Thumbnail */}
            {media.thumbnail && (
              <div className="relative aspect-video w-full sm:w-48 shrink-0">
                <Image
                  src={media.thumbnail}
                  alt={media.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}

            {/* Info */}
            <div className="flex flex-1 flex-col gap-3 p-4">
              <h3 className="font-semibold line-clamp-2">{media.title}</h3>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                {media.author && (
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {media.author}
                  </span>
                )}
                {media.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {media.duration}
                  </span>
                )}
              </div>

              {/* Format selector */}
              {media.formats.length > 1 && (
                <FormatSelector
                  formats={media.formats}
                  selected={selectedFormat}
                  onSelect={setSelectedFormat}
                />
              )}

              {/* Download button */}
              <Button
                onClick={() => onDownload(selectedFormat)}
                disabled={isDownloading}
                className="mt-auto w-full sm:w-auto"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("downloading")}
                  </>
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    {t("download")}
                    {selectedFormat.size && ` (${selectedFormat.size})`}
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
