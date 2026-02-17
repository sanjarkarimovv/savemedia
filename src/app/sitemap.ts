import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://savemedia.uz";

const locales = ["uz", "ru", "en"];

const staticPages = [
  "",
  "/instagram-downloader",
  "/youtube-downloader",
  "/tiktok-downloader",
  "/twitter-video-downloader",
  "/pinterest-downloader",
  "/donate",
  "/about",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of staticPages) {
    for (const locale of locales) {
      const prefix = locale === "uz" ? "" : `/${locale}`;
      entries.push({
        url: `${BASE_URL}${prefix}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "daily" : "weekly",
        priority: page === "" ? 1.0 : page.includes("downloader") ? 0.9 : 0.5,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [
              l,
              `${BASE_URL}${l === "uz" ? "" : `/${l}`}${page}`,
            ])
          ),
        },
      });
    }
  }

  return entries;
}
