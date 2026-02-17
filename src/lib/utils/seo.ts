import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://savemedia.uz";

interface GenerateMetadataOptions {
  title: string;
  description: string;
  path?: string;
  locale?: string;
}

export function generatePageMetadata({
  title,
  description,
  path = "",
  locale = "uz",
}: GenerateMetadataOptions): Metadata {
  const prefix = locale === "uz" ? "" : `/${locale}`;
  const url = `${BASE_URL}${prefix}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${BASE_URL}${path}`,
        ru: `${BASE_URL}/ru${path}`,
        en: `${BASE_URL}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "SaveMedia",
      type: "website",
      locale: locale === "uz" ? "uz_UZ" : locale === "ru" ? "ru_RU" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function generateWebApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SaveMedia",
    url: BASE_URL,
    description:
      "Download videos, photos and audio from Instagram, YouTube, TikTok, Twitter and Pinterest. Fast, free and safe.",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    browserRequirements: "Requires a modern web browser",
    softwareVersion: "1.0",
  };
}
