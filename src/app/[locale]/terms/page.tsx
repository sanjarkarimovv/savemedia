import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <TermsContent />;
}

function TermsContent() {
  const t = useTranslations("footer");

  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold sm:text-4xl">{t("terms")}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: February 2026</p>

      <div className="mt-8 space-y-8 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground">1. Acceptance of Terms</h2>
          <p className="mt-3">
            By using SaveMedia, you agree to be bound by these Terms of Service. If you do not
            agree to these terms, please do not use the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">2. Description of Service</h2>
          <p className="mt-3">
            SaveMedia is a free web-based tool that allows users to download publicly available
            media content from social media platforms. The service is provided &ldquo;as is&rdquo;
            without any warranties.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">3. User Responsibilities</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>You are solely responsible for the content you download using SaveMedia.</li>
            <li>
              You must ensure you have the right to download and use the content, and that your
              use complies with applicable laws and the original platform&apos;s terms of service.
            </li>
            <li>You may not use SaveMedia for any illegal or unauthorized purpose.</li>
            <li>
              You may not use SaveMedia to download copyrighted content without the copyright
              holder&apos;s permission.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">4. Intellectual Property</h2>
          <p className="mt-3">
            SaveMedia does not claim ownership of any content downloaded through the service.
            All content belongs to its respective copyright holders. SaveMedia does not host
            any downloaded content on its servers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">5. Limitation of Liability</h2>
          <p className="mt-3">
            SaveMedia shall not be liable for any direct, indirect, incidental, or consequential
            damages resulting from the use or inability to use the service. We do not guarantee
            the availability, accuracy, or reliability of the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">6. Service Availability</h2>
          <p className="mt-3">
            We reserve the right to modify, suspend, or discontinue the service at any time
            without prior notice. We are not liable for any modification, suspension, or
            discontinuation of the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">7. DMCA / Copyright</h2>
          <p className="mt-3">
            If you believe that content downloaded through SaveMedia infringes your copyright,
            please contact us at{" "}
            <span className="text-foreground">dmca@savemedia.uz</span> with the details of
            the alleged infringement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">8. Changes to Terms</h2>
          <p className="mt-3">
            We reserve the right to update these Terms of Service at any time. Changes will be
            posted on this page. Continued use of the service after changes constitutes acceptance
            of the new terms.
          </p>
        </section>
      </div>
    </div>
  );
}
