"use client";

import { RotateCcw } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import useBuyAgain from "@/app/hooks/dashboard/useBuyAgain";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type BuyAgainButtonProps = {
  order: ShopperOrder;
  className?: string;
  variant?: "line" | "lineSmall";
};

/* "Buy again": the same items back in the store's bag, never for a closed store. */
export default function BuyAgainButton({ order, className, variant = "line" }: BuyAgainButtonProps) {
  const t = useTranslation("myOrders");
  const { buyAgain } = useBuyAgain();

  if (order.store.status !== "active") return null;

  return (
    <PillButton
      variant={variant}
      className={className}
      aria-label={formatMessage(t.buyAgainLabel, { number: isolate(order.number) })}
      onClick={() => buyAgain(order)}
    >
      <RotateCcw aria-hidden="true" focusable="false" className="size-4 rtl:-scale-x-100" />
      {t.buyAgain}
    </PillButton>
  );
}
