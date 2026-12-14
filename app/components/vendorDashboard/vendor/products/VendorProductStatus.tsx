"use client";

import { Archive, Check, PencilLine, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductStatus as ProductStatus } from "@/app/lib/dashboard/vendorTypes";
import { cn } from "@/app/lib/global/utils";

const STATUS_META: Record<ProductStatus, { icon: LucideIcon; tone: string }> = {
  active: { icon: Check, tone: "border-night-ink text-night-ink" },
  draft: { icon: PencilLine, tone: "border-dusk-ink text-dusk-ink" },
  archived: { icon: Archive, tone: "border-dusk-ink text-dusk-ink" },
};

/*
  A product's status in the one badge style of the dashboard (build notes
  04): an outlined pill with its own icon, so the word is never alone in a
  colour. StatusBadge covers orders and stores, not products.
*/
export default function VendorProductStatus({ status }: { status: ProductStatus }) {
  const t = useTranslation("vendorProducts.status");
  const { icon: Icon, tone } = STATUS_META[status];

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full border-[1.5px] bg-canvas-white px-2.5 text-[0.85rem] font-semibold whitespace-nowrap",
        tone,
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" focusable="false" />
      <span>{t[status]}</span>
    </span>
  );
}
