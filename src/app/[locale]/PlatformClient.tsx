"use client";

import { useTranslations } from "next-intl";
import { PlatformPageTemplate } from "@/components/features/PlatformPageTemplate";
import type { Platform } from "@/types/media";

interface PlatformClientProps {
  platform: Platform;
}

const featureCounts: Record<Platform, number> = {
  instagram: 5,
  youtube: 6,
  tiktok: 5,
  twitter: 5,
  pinterest: 5,
};

const faqCounts: Record<Platform, number> = {
  instagram: 4,
  youtube: 4,
  tiktok: 4,
  twitter: 4,
  pinterest: 4,
};

export function PlatformClient({ platform }: PlatformClientProps) {
  const t = useTranslations("platformPages");

  const features = Array.from(
    { length: featureCounts[platform] },
    (_, i) => t(`${platform}.features.f${i + 1}`)
  );

  const faqItems = Array.from(
    { length: faqCounts[platform] },
    (_, i) => ({
      question: t(`${platform}.faq.q${i + 1}.question`),
      answer: t(`${platform}.faq.q${i + 1}.answer`),
    })
  );

  return (
    <PlatformPageTemplate
      platform={platform}
      title={t(`${platform}.title`)}
      subtitle={t(`${platform}.subtitle`)}
      features={features}
      faqItems={faqItems}
      faqTitle={t("faqTitle")}
    />
  );
}
