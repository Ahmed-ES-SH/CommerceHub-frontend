"use client";

import { Archive, Check, PencilLine } from "lucide-react";
import VendorProductBadge from "@/app/components/vendorDashboard/vendor/products/VendorProductBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductStatus as ProductStatus } from "@/app/lib/dashboard/vendorTypes";

const STATUS_META = {
  active: { icon: Check, tone: "ink" },
  draft: { icon: PencilLine, tone: "muted" },
  archived: { icon: Archive, tone: "muted" },
} as const;

/* A product's status. StatusBadge covers orders and stores, not products. */
export default function VendorProductStatus({ status }: { status: ProductStatus }) {
  const t = useTranslation("vendorProducts.status");

  return <VendorProductBadge {...STATUS_META[status]} label={t[status]} />;
}
