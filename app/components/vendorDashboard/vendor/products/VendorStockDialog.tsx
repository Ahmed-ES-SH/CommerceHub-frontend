"use client";

import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import VendorProductThumb from "@/app/components/vendorDashboard/vendor/products/VendorProductThumb";
import VendorStockForm from "@/app/components/vendorDashboard/vendor/products/VendorStockForm";
import VendorStockPanel from "@/app/components/vendorDashboard/vendor/products/VendorStockPanel";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { useVendorStockAdjust } from "@/app/hooks/dashboard/useVendorStockAdjust";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

type Adjust = ReturnType<typeof useVendorStockAdjust>;

/*
  Adjust stock (build notes 5): the side panel for one product, and the
  "Leave without saving?" question when numbers were typed. It stays mounted
  once opened, so closing returns the focus to the button that opened it.
*/
export default function VendorStockDialog({
  adjust,
  locale,
}: {
  adjust: Adjust;
  locale: Locale;
}) {
  const t = useTranslation("vendorProducts.adjust");
  const optionsCount = useTranslation("vendorProducts.optionsCount");
  const unsaved = useTranslation("common.unsaved");
  const { panel, busy, typed, leaveOpen, setLeaveOpen, requestClose, leave } = adjust;
  // Reloading the page or following a link with numbers typed asks first too.
  const { dialog: leavePageDialog } = useUnsavedChanges(typed && !!panel?.open);
  if (!panel) return null;

  const { product, options } = panel;
  const only = options.length === 1 ? options[0] : null;

  return (
    <>
      <VendorStockPanel
        open={panel.open}
        wide={options.length > 1}
        busy={busy}
        title={t.title}
        closeLabel={t.close}
        onRequestClose={requestClose}
        header={
          <div className="flex items-center gap-4">
            <VendorProductThumb product={product} size="list" />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="font-heading text-[1.4rem] leading-tight font-extrabold">
                <bdi>{product.name}</bdi>
              </p>
              <p className="text-[0.95rem] text-ink-haze">
                {only
                  ? richMessage(t.optionLine, {
                      title: <bdi>{only.title}</bdi>,
                      sku: <bdi dir="ltr">{only.sku}</bdi>,
                    })
                  : formatPlural(optionsCount, options.length, locale)}
              </p>
            </div>
          </div>
        }
      >
        <VendorStockForm adjust={adjust} locale={locale} options={options} />
      </VendorStockPanel>
      <ConfirmDialog
        open={leaveOpen}
        onOpenChange={setLeaveOpen}
        title={unsaved.title}
        description={unsaved.description}
        confirmLabel={unsaved.confirm}
        cancelLabel={unsaved.cancel}
        closeLabel={unsaved.close}
        onConfirm={leave}
      />
      {leavePageDialog}
    </>
  );
}
