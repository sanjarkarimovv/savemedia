"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  Instagram,
  Youtube,
  Music,
  Twitter,
  Image as ImageIcon,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, LucideIcon> = {
  instagram: Instagram,
  youtube: Youtube,
  music: Music,
  twitter: Twitter,
  pin: ImageIcon,
};

const colorMap: Record<string, string> = {
  instagram: "from-pink-500 to-purple-500",
  youtube: "from-red-500 to-red-600",
  music: "from-gray-800 to-gray-900 dark:from-gray-100 dark:to-gray-200",
  twitter: "from-blue-400 to-blue-500",
  pin: "from-red-500 to-red-700",
};

interface PlatformCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  index?: number;
}

export function PlatformCard({ icon, title, description, href, index = 0 }: PlatformCardProps) {
  const Icon = iconMap[icon] || ImageIcon;
  const gradient = colorMap[icon] || "from-gray-500 to-gray-600";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Link href={href}>
        <Card className="group cursor-pointer transition-all hover:shadow-md hover:-translate-y-1">
          <CardContent className="flex items-start gap-4 p-5">
            <div className={`rounded-lg bg-gradient-to-br ${gradient} p-2.5 text-white dark:text-black`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold group-hover:text-primary transition-colors">
                {title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
