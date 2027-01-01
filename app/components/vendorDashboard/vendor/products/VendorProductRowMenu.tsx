"use client";

import { MoreHorizontal } from "lucide-react";
import Menu from "@/app/components/ui/Menu";
import { vendorProductMenuRows } from "@/app/helpers/dashboard/vendorProductMenuRows";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import { localeDirection, type Locale } from "@/app/lib/global/locales";

/* The "More" menu of a product's row; the rows are built in the helper. */
export default function VendorProductRowMenu({
  locale,
  product,
  storeSlug,
  readOnly,
  storeOpen,
  demoSeller,
  onArchive,
  onUnarchive,
  onDelete,
  onNominate,
}: {
  locale: Locale;
  product: VendorProductSummary;
  storeSlug: string;
  readOnly: boolean;
  storeOpen: boolean;
  demoSeller: boolean;
  onArchive: (product: VendorProductSummary) => void;
  onUnarchive: (product: VendorProductSummary) => void;
  onDelete: (product: VendorProductSummary) => void;
  onNominate: (product: VendorProductSummary) => void;
}) {
  const t = useTranslation("vendorProducts.rowMenu");
  const problems = useTranslation("vendorProducts.dialogs.problems");

  return (
    <Menu
      label={formatMessage(t.label, { name: isolate(product.name) })}
      menuLabel={t.menuLabel}
      trigger={<MoreHorizontal className="size-5" aria-hidden="true" focusable="false" />}
      triggerClassName="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-dusk-ink transition-colors duration-150 hover:bg-pavement hover:text-night-ink"
      rows={vendorProductMenuRows({
        locale,
        product,
        storeSlug,
        readOnly,
        storeOpen,
        nominateBlocked: demoSeller ? problems.DEMO_RESTRICTED : null,
        texts: t,
        onArchive,
        onUnarchive,
        onDelete,
        onNominate,
      })}
      dir={localeDirection(locale)}
    />
  );
}
