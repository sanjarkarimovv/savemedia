"use client";

import { useTranslations } from "next-intl";
import { Download } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t py-6">
      <div className="container mx-auto flex flex-col items-center gap-2 px-4 text-center text-sm text-muted-foreground">
        <Link href="/" className="flex items-center gap-1.5 font-semibold text-foreground">
          <Download className="h-4 w-4" />
          SaveMedia
        </Link>
        <p>{t("description")}</p>
        <p className="text-xs">{t("copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
