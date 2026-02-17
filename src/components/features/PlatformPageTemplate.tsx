"use client";

import { useTranslations } from "next-intl";
import { UrlInput } from "@/components/features/UrlInput";
import { ResultCard } from "@/components/features/ResultCard";
import { FaqAccordion } from "@/components/features/FaqAccordion";
import { ProgressBar } from "@/components/features/ProgressBar";
import { DonationModal } from "@/components/features/DonationModal";
import { useExtract } from "@/hooks/useExtract";
import { useDownload } from "@/hooks/useDownload";
import { useHistory } from "@/hooks/useHistory";
import { useAppStore } from "@/store/app";
import type { MediaFormat, Platform } from "@/types/media";
import { motion } from "framer-motion";

interface FaqItem {
  question: string;
  answer: string;
}

interface PlatformPageTemplateProps {
  platform: Platform;
  title: string;
  subtitle: string;
  features: string[];
  faqItems: FaqItem[];
  faqTitle: string;
}

export function PlatformPageTemplate({
  platform,
  title,
  subtitle,
  features,
  faqItems,
  faqTitle,
}: PlatformPageTemplateProps) {
  const t = useTranslations();
  const extract = useExtract();
  const { isDownloading, progress, download } = useDownload();
  const { addItem } = useHistory();
  const { showDonationModal, setShowDonationModal, incrementDownloadCount } =
    useAppStore();

  function handleSubmit(url: string) {
    extract.mutate(url);
  }

  function handleDownload(format: MediaFormat) {
    if (!extract.data) return;
    download(format.url, `${extract.data.data.title}.${format.format}`);
    incrementDownloadCount();
    addItem({
      url: extract.data.data.sourceUrl,
      platform: extract.data.data.platform,
      title: extract.data.data.title,
      thumbnail: extract.data.data.thumbnail,
    });
  }

  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full bg-gradient-to-b from-muted/50 to-background px-4 py-16 sm:py-20">
        <div className="container mx-auto flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-xl text-muted-foreground sm:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 w-full max-w-2xl"
          >
            <UrlInput onSubmit={handleSubmit} isLoading={extract.isPending} />
          </motion.div>

          {extract.isError && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-destructive"
            >
              {extract.error.message}
            </motion.p>
          )}
        </div>
      </section>

      {/* Result */}
      {extract.data && (
        <section className="w-full px-4 py-8">
          <div className="container mx-auto">
            <ResultCard
              media={extract.data.data}
              onDownload={handleDownload}
              isDownloading={isDownloading}
            />
            {isDownloading && (
              <div className="mt-4">
                <ProgressBar value={progress} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="w-full px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold">
            {t("howItWorks.title")}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-lg border p-4"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="text-sm">{feature}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full bg-muted/30 px-4 py-16">
        <div className="container mx-auto">
          <FaqAccordion title={faqTitle} items={faqItems} />
        </div>
      </section>

      <DonationModal
        open={showDonationModal}
        onClose={() => setShowDonationModal(false)}
      />
    </div>
  );
}
