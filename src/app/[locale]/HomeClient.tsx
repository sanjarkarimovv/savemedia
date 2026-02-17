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
import type { MediaFormat } from "@/types/media";
import { motion } from "framer-motion";
import {
  Copy,
  ClipboardPaste,
  Download,
  Instagram,
  Youtube,
  Music,
  Twitter,
  Image as ImageIcon,
} from "lucide-react";

export function HomeClient() {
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

  const faqItems = [
    { question: t("faq.q1.question"), answer: t("faq.q1.answer") },
    { question: t("faq.q2.question"), answer: t("faq.q2.answer") },
    { question: t("faq.q3.question"), answer: t("faq.q3.answer") },
    { question: t("faq.q4.question"), answer: t("faq.q4.answer") },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-b from-muted/50 to-background px-4 py-16 sm:py-24">
        <div className="container mx-auto flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {t("hero.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-xl text-muted-foreground sm:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* Platform icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-6 flex items-center gap-4 text-muted-foreground/60"
          >
            <Instagram className="h-5 w-5" />
            <Youtube className="h-5 w-5" />
            <Music className="h-5 w-5" />
            <Twitter className="h-5 w-5" />
            <ImageIcon className="h-5 w-5" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 w-full max-w-2xl"
          >
            <UrlInput
              onSubmit={handleSubmit}
              isLoading={extract.isPending}
            />
          </motion.div>

          {/* Error */}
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

      {/* How It Works */}
      <section className="w-full px-4 py-16">
        <div className="container mx-auto">
          <h2 className="mb-10 text-center text-2xl font-bold sm:text-3xl">
            {t("howItWorks.title")}
          </h2>
          <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-3">
            {[
              { icon: Copy, key: "step1", step: "1" },
              { icon: ClipboardPaste, key: "step2", step: "2" },
              { icon: Download, key: "step3", step: "3" },
            ].map(({ icon: Icon, key, step }) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold">
                  {step}
                </div>
                <h3 className="mt-4 font-semibold">
                  {t(`howItWorks.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t(`howItWorks.${key}.description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full px-4 py-16 bg-muted/30">
        <div className="container mx-auto">
          <FaqAccordion title={t("faq.title")} items={faqItems} />
        </div>
      </section>

      {/* Donation Modal */}
      <DonationModal
        open={showDonationModal}
        onClose={() => setShowDonationModal(false)}
      />
    </div>
  );
}
