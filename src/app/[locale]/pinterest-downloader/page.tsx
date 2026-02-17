import { setRequestLocale } from "next-intl/server";
import { PlatformClient } from "../PlatformClient";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PinterestDownloaderPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PlatformClient platform="pinterest" />;
}
