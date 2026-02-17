import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { generateWebApplicationSchema } from "@/lib/utils/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SaveMedia — Download Videos from Social Media",
    template: "%s | SaveMedia",
  },
  description:
    "Download videos, photos and audio from Instagram, YouTube, TikTok, Twitter and Pinterest. Fast, free and safe.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://savemedia.uz"
  ),
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateWebApplicationSchema();

  return (
    <html suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
