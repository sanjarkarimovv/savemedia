import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Download, Shield, Zap, Globe } from "lucide-react";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations("navbar");

  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold sm:text-4xl">{t("about")} — SaveMedia</h1>

      <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
        <p>
          SaveMedia is a free online tool that allows you to download videos, photos, and audio
          from popular social media platforms including Instagram, YouTube, TikTok, Twitter/X,
          and Pinterest.
        </p>
        <p>
          Our mission is simple: make it easy for everyone to save their favorite content from
          social media for offline viewing. No registration, no hidden fees, no limits.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {[
          {
            icon: Zap,
            title: "Fast",
            desc: "Downloads start in seconds. No waiting, no queues.",
          },
          {
            icon: Shield,
            title: "Safe & Private",
            desc: "We don't store any personal data. Zero tracking.",
          },
          {
            icon: Download,
            title: "Free",
            desc: "100% free with no download limits or paywalls.",
          },
          {
            icon: Globe,
            title: "Multi-language",
            desc: "Available in O'zbek, Russian, and English.",
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex gap-4 rounded-lg border p-5">
            <Icon className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-4 text-muted-foreground leading-relaxed">
        <h2 className="text-xl font-bold text-foreground">Disclaimer</h2>
        <p>
          SaveMedia does not host any copyrighted content. All media is downloaded directly from
          the original platform servers. Users are responsible for ensuring they have the right
          to download and use the content. SaveMedia is not affiliated with Instagram, YouTube,
          TikTok, Twitter/X, or Pinterest.
        </p>
      </div>
    </div>
  );
}
