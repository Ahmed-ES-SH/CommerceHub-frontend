"use client";

import ProductFormKinds from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormKinds";
import ProductFormModeSwitch from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormModeSwitch";
import ProductFormOptionsNotice from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormOptionsNotice";
import ProductFormRows from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormRows";
import ProductFormTotals from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormTotals";
import ProductFormVersion from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormVersion";
import { optionsTitleId } from "@/app/helpers/dashboard/productFormFieldIds";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";

/*
  Options and prices (build notes 6): one version's four fields, or the kinds
  of options, a row for each option and the totals.
*/
export default function ProductFormOptions({
  form,
  errors,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
}) {
  const t = useTranslation("productForm");
  const { mode, versions } = form.options;
  const several = mode === "several";
  const only = versions.findIndex((version) => version.status === "active");

  return (
    <section
      id="stock"
      tabIndex={-1}
      className="flex scroll-mt-20 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4 focus:outline-none"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h2
          id={optionsTitleId}
          tabIndex={-1}
          className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]"
        >
          {t.panels.options}
        </h2>
        {!form.readOnly && <ProductFormModeSwitch options={form.options} />}
      </div>

      {several && <ProductFormKinds form={form} errors={errors} />}
      <ProductFormOptionsNotice
        notice={form.options.notice}
        error={several ? errors.versionsMessage : undefined}
      />
      {several ? (
        <ProductFormRows form={form} errors={errors} />
      ) : (
        <>
          {form.readOnly && (
            <h3 className="m-0 text-[1.05rem] font-bold">{t.options.oneVersion}</h3>
          )}
          <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <ProductFormVersion form={form} errors={errors} index={only} />
          </div>
        </>
      )}

      <p className="m-0 text-[0.85rem] leading-relaxed text-dusk-ink">{t.fields.priceNote}</p>
      {several && <ProductFormTotals versions={form.options.active} onHandOf={form.stock.onHand} />}
    </section>
  );
}
