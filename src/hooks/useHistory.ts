"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { DownloadHistoryItem } from "@/types/common";

const STORAGE_KEY = "savemedia_history";
const MAX_ITEMS = 20;
const EMPTY_ARRAY: DownloadHistoryItem[] = [];

let listeners: (() => void)[] = [];
let cachedSnapshot: DownloadHistoryItem[] = EMPTY_ARRAY;
let cachedRaw: string | null = null;

function emitChange() {
  listeners.forEach((l) => l());
}

function getSnapshot(): DownloadHistoryItem[] {
  if (typeof window === "undefined") return EMPTY_ARRAY;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSnapshot = raw ? JSON.parse(raw) : EMPTY_ARRAY;
    }
    return cachedSnapshot;
  } catch {
    return EMPTY_ARRAY;
  }
}

function getServerSnapshot(): DownloadHistoryItem[] {
  return EMPTY_ARRAY;
}

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function useHistory() {
  const history = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addItem = useCallback((item: Omit<DownloadHistoryItem, "id" | "downloadedAt">) => {
    const current = getSnapshot();
    const newItem: DownloadHistoryItem = {
      ...item,
      id: crypto.randomUUID(),
      downloadedAt: new Date().toISOString(),
    };

    const updated = [newItem, ...current].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    emitChange();
  }, []);

  const clearHistory = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    emitChange();
  }, []);

  return { history, addItem, clearHistory };
}
