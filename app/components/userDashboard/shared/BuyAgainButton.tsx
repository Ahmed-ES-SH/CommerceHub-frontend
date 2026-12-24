"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import BuyAgainReport from "@/app/components/userDashboard/shared/BuyAgainReport";
import { buyAgain, type BuyAgainLine } from "@/app/helpers/dashboard/buyAgain";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ShopperOrderSummary } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

type BuyAgainButtonProps = {
  order: ShopperOrderSummary;
  className?: string;
  variant?: "line" | "lineSmall";
};

/* "Buy again", never for a closed store. While it adds, another press does nothing. */
export default function BuyAgainButton({ order, className, variant = "line" }: BuyAgainButtonProps) {
  const t = useTranslation("myOrders");
  const { showToast } = useToast();
  const [isAdding, setAdding] = useState(false);
  const [report, setReport] = useState<{ lines: BuyAgainLine[]; open: boolean } | null>(null);
  /** Read at once, so a double click finds it. */
  const underway = useRef(false);

  // A page that was left must not come back with an open report.
  useLayoutEffect(() => () => setReport(null), []);

  if (!order.store.is_available) return null;

  async function add() {
    if (underway.current) return;
    underway.current = true;
    setAdding(true);
    setReport(null);
    const lines = await buyAgain(order.items);
    underway.current = false;
    setAdding(false);

    if (!lines) showToast(t.buyAgainResult.stockFailed, null);
    // Without a second argument the toast links to the cart.
    else if (lines.every(({ outcome }) => outcome.kind === "added")) showToast(t.buyAgainResult.added);
    else setReport({ lines, open: true });
  }

  return (
    <>
      <PillButton
        variant={variant}
        // Still takes the pointer while adding: a click must not fall through to the order's link.
        className={cn("aria-disabled:pointer-events-auto", className)}
        aria-label={formatMessage(t.buyAgainLabel, { number: isolate(order.number) })}
        aria-disabled={isAdding || undefined}
        aria-busy={isAdding || undefined}
        onClick={() => void add()}
      >
        <RotateCcw aria-hidden="true" focusable="false" className="size-4 rtl:-scale-x-100" />
        {isAdding ? t.buyAgainBusy : t.buyAgain}
      </PillButton>
      {report && (
        <BuyAgainReport
          lines={report.lines}
          open={report.open}
          onClose={() => setReport({ lines: report.lines, open: false })}
        />
      )}
    </>
  );
}
