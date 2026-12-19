"use client";

import { Store } from "lucide-react";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* "Copper Kettle already has 2 of the 8 featured products", with an icon and readable color. */
export default function AdminFeaturedStoreCount({
  locale,
  storeName,
  count,
  total,
  tone = "light",
  className,
}: {
  locale: Locale;
  storeName: string;
  count: number;
  total: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  const t = useTranslation("featured.storeCount");
  if (count <= 0) return null;

  return (
    <p
      className={cn(
        "flex items-start gap-1.5 text-[0.88rem] leading-snug font-semibold",
        tone === "dark" ? "text-canvas-white" : "text-night-ink",
        className,
      )}
    >
      <Store className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
      <span>
        {formatPlural(t, count, locale, {
          store: isolate(storeName),
          total: formatNumber(total, locale),
        })}
      </span>
    </p>
  );
}
