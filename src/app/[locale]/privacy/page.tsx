import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PrivacyContent />;
}

function PrivacyContent() {
  const t = useTranslations("footer");

  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold sm:text-4xl">{t("privacy")}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: February 2026</p>

      <div className="mt-8 space-y-8 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground">1. Information We Collect</h2>
          <p className="mt-3">
            SaveMedia does <strong>not</strong> collect, store, or process any personal information.
            We do not require registration, login, or any form of account creation.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">2. Cookies & Tracking</h2>
          <p className="mt-3">
            We use only essential cookies for the website to function correctly (e.g., language
            preference, theme preference). We do not use any third-party tracking cookies,
            analytics cookies, or advertising cookies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">3. Data Processing</h2>
          <p className="mt-3">
            When you submit a URL for downloading, the URL is sent to our server solely for the
            purpose of processing your download request. We do not log, store, or retain the URLs
            you submit or any metadata about the content you download.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">4. Third-Party Services</h2>
          <p className="mt-3">
            Downloaded media is fetched directly from the respective social media platform servers.
            SaveMedia acts as a proxy and does not store any downloaded files on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">5. Data Security</h2>
          <p className="mt-3">
            All connections to SaveMedia are encrypted using HTTPS/TLS. Since we do not collect
            personal data, there is no personal data at risk.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">6. Children&apos;s Privacy</h2>
          <p className="mt-3">
            SaveMedia is not directed at children under 13. We do not knowingly collect information
            from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">7. Changes to This Policy</h2>
          <p className="mt-3">
            We may update this Privacy Policy from time to time. Any changes will be posted on this
            page with an updated revision date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">8. Contact</h2>
          <p className="mt-3">
            If you have questions about this Privacy Policy, please contact us at{" "}
            <span className="text-foreground">privacy@savemedia.uz</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
