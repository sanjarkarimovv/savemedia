import { create } from "zustand";
import type { MediaInfo } from "@/types/media";

interface AppState {
  currentMedia: MediaInfo | null;
  isExtracting: boolean;
  isDownloading: boolean;
  downloadProgress: number;
  downloadCount: number;
  showDonationModal: boolean;

  setCurrentMedia: (media: MediaInfo | null) => void;
  setIsExtracting: (v: boolean) => void;
  setIsDownloading: (v: boolean) => void;
  setDownloadProgress: (v: number) => void;
  incrementDownloadCount: () => void;
  setShowDonationModal: (v: boolean) => void;
  reset: () => void;
}

const DONATION_INTERVAL = 5;

export const useAppStore = create<AppState>((set, get) => ({
  currentMedia: null,
  isExtracting: false,
  isDownloading: false,
  downloadProgress: 0,
  downloadCount: 0,
  showDonationModal: false,

  setCurrentMedia: (media) => set({ currentMedia: media }),
  setIsExtracting: (v) => set({ isExtracting: v }),
  setIsDownloading: (v) => set({ isDownloading: v }),
  setDownloadProgress: (v) => set({ downloadProgress: v }),

  incrementDownloadCount: () => {
    const count = get().downloadCount + 1;
    set({
      downloadCount: count,
      showDonationModal: count % DONATION_INTERVAL === 0,
    });
  },

  setShowDonationModal: (v) => set({ showDonationModal: v }),

  reset: () =>
    set({
      currentMedia: null,
      isExtracting: false,
      isDownloading: false,
      downloadProgress: 0,
    }),
}));
