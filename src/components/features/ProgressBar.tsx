"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  filename?: string;
}

export function ProgressBar({ value, filename }: ProgressBarProps) {
  const rounded = Math.round(value);
  const isComplete = rounded >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto rounded-lg border bg-card p-4 shadow-sm"
    >
      <div className="flex items-center justify-between text-sm mb-3">
        <span className="text-muted-foreground truncate max-w-xs">
          {isComplete ? "Download complete!" : filename || "Downloading..."}
        </span>
        <span className={`font-bold tabular-nums ${isComplete ? "text-green-500" : "text-primary"}`}>
          {rounded}%
        </span>
      </div>

      <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full ${isComplete ? "bg-green-500" : "bg-primary"}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
        {!isComplete && value > 0 && (
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-white/20"
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.3 }}
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
              animation: "shimmer 1.5s infinite",
            }}
          />
        )}
      </div>
    </motion.div>
  );
}
