"use client";

import { Clock, Minus, Star } from "lucide-react";
import VendorProductBadge from "@/app/components/vendorDashboard/vendor/products/VendorProductBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";

const HOME_META = {
  approved: { icon: Star, tone: "ink" },
  nominated: { icon: Clock, tone: "ink" },
  rejected: { icon: Minus, tone: "muted" },
} as const;

/*
  Where a product stands on the CommerceHub home page (build notes 5). Only
  a product on sale can be there, so a draft or an archived one has a dash.
*/
export default function VendorProductHomeStatus({
  product,
}: {
  product: Pick<VendorProductSummary, "status" | "featured_status">;
}) {
  const t = useTranslation("vendorProducts.homeStatus");
  const { status, featured_status: featured } = product;

  if (status !== "active") {
    return (
      <span className="text-[0.92rem] text-dusk-ink">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{t.notOnSale}</span>
      </span>
    );
  }
  if (featured === "none") {
    return <span className="text-[0.92rem] text-dusk-ink">{t.none}</span>;
  }
  return <VendorProductBadge {...HOME_META[featured]} label={t[featured]} />;
}
