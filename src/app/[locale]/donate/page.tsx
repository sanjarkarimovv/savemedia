import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Heart, Server, Coffee, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function DonatePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DonateContent />;
}

function DonateContent() {
  const t = useTranslations("donate");

  const monthlyGoal = 50;
  const currentAmount = 12;
  const percentage = Math.round((currentAmount / monthlyGoal) * 100);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
          <Heart className="h-8 w-8 text-red-500" />
        </div>

        <h1 className="mt-6 text-3xl font-bold sm:text-4xl">{t("title")}</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">{t("subtitle")}</p>

        {/* Monthly Goal Progress */}
        <Card className="mt-10 w-full max-w-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{t("monthlyGoal")}</span>
              <span className="text-muted-foreground">
                ${currentAmount} / ${monthlyGoal}
              </span>
            </div>
            <Progress value={percentage} className="mt-3 h-3" />
            <p className="mt-2 text-xs text-muted-foreground text-right">
              {percentage}%
            </p>
          </CardContent>
        </Card>

        {/* Server Costs Breakdown */}
        <div className="mt-10 grid w-full gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex flex-col items-center p-5">
              <Server className="h-6 w-6 text-blue-500" />
              <span className="mt-2 text-lg font-bold">$5/mo</span>
              <span className="text-sm text-muted-foreground">Cobalt API Server</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-5">
              <Star className="h-6 w-6 text-yellow-500" />
              <span className="mt-2 text-lg font-bold">$10/yr</span>
              <span className="text-sm text-muted-foreground">Domain</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-5">
              <Coffee className="h-6 w-6 text-amber-600" />
              <span className="mt-2 text-lg font-bold">$0</span>
              <span className="text-sm text-muted-foreground">Vercel Hosting</span>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <Button size="lg" className="text-lg px-8" asChild>
            <a
              href="https://buymeacoffee.com/savemedia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Coffee className="mr-2 h-5 w-5" />
              {t("cta")}
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">{t("thankYou")}</p>
        </div>
      </div>
    </div>
  );
}
