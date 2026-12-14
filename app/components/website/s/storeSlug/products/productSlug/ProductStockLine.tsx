"use client";

import { CheckCircle2, CircleAlert, CircleX, LoaderCircle, TriangleAlert } from "lucide-react";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

export type StockStatus = "checking" | "failed" | "soldOut" | "lowStock" | "inStock";
const STATUS_ICONS = {
  checking: <LoaderCircle aria-hidden="true" size={18} className="text-dusk-ink animate-spin" />,
  failed: <CircleAlert aria-hidden="true" size={18} />,
  soldOut: <CircleX aria-hidden="true" size={18} />,
  lowStock: <TriangleAlert aria-hidden="true" size={18} />,
  inStock: <CheckCircle2 aria-hidden="true" size={18} className="text-store-tx" />,
};

type Props = {
  status: StockStatus;
  count: number;
  locale: Locale;
  message?: string;
  onRetry: () => void;
};

export default function ProductStockLine({ status, count, locale, message, onRetry }: Props) {
  const t = useTranslation("product");
  let displayMessage = message ?? t.inStock;
  if (!message) {
    switch (status) {
      case "checking": displayMessage = t.checkingStock; break;
      case "failed": displayMessage = t.stockFailed; break;
      case "soldOut": displayMessage = t.soldOut; break;
      case "lowStock": displayMessage = formatPlural(t.onlyLeft, count, locale); break;
    }
  }

  return (
    <p
      className={cn(
        "flex min-h-11 flex-wrap items-center gap-2 text-sm font-semibold",
        status === "soldOut" || status === "failed" ? "text-error-brick" : "text-night-ink",
      )}
      aria-live="polite"
    >
      {STATUS_ICONS[status]}
      <span>{displayMessage}</span>
      {status === "failed" && (
        <button
          type="button"
          className="min-h-11 underline underline-offset-2"
          onClick={onRetry}
        >
          {t.tryAgain}
        </button>
      )}
    </p>
  );
}
