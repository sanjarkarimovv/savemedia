"use client";

import { useMutation } from "@tanstack/react-query";
import type { ExtractResponse, ErrorResponse } from "@/types/api";

async function fetchExtract(url: string): Promise<ExtractResponse> {
  const res = await fetch("/api/extract", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    const err = data as ErrorResponse;
    throw new Error(err.error?.message || "Extraction failed");
  }

  return data as ExtractResponse;
}

export function useExtract() {
  return useMutation({
    mutationFn: fetchExtract,
  });
}
