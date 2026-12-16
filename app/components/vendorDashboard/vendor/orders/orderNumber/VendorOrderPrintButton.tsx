"use client";

import { Printer } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Sits beside the items header, where the seller packs, to print its slip. */
export default function VendorOrderPrintButton() {
  const t = useTranslation("vendorOrders.details.slip");

  return (
    <PillButton variant="line" className="min-h-11" onClick={() => window.print()}>
      <Printer aria-hidden="true" focusable="false" className="size-4" />
      {t.print}
    </PillButton>
  );
}
