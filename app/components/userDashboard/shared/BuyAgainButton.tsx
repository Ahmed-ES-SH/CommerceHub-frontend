"use client";

import { RotateCcw } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type BuyAgainButtonProps = {
  order: ShopperOrder;
  className?: string;
  variant?: "line" | "lineSmall";
};

/*
  "Buy again", never for a closed store. It waits for plan 08: sample orders
  hold sample ids, which must not reach the cart, so it only says it isn't
  connected.
*/
export default function BuyAgainButton({ order, className, variant = "line" }: BuyAgainButtonProps) {
  const t = useTranslation("myOrders");
  const { showToast } = useToast();

  if (order.store.status !== "active") return null;

  return (
    <PillButton
      variant={variant}
      className={className}
      aria-label={formatMessage(t.buyAgainLabel, { number: isolate(order.number) })}
      onClick={() => showToast(t.buyAgainNotConnected, null)}
    >
      <RotateCcw aria-hidden="true" focusable="false" className="size-4 rtl:-scale-x-100" />
      {t.buyAgain}
    </PillButton>
  );
}
