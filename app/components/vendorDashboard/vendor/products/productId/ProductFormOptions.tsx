"use client";

import ProductFormOptionsList from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormOptionsList";
import ProductFormVersion from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormVersion";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";

/*
  Options and prices (build notes 6). Part 1 shows one version's fields, or a
  saved product's several options as a read-only list until part 2 edits them.
*/
export default function ProductFormOptions({
  form,
  errors,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
}) {
  const t = useTranslation("productForm");
  const locale = useLocale();
  const optionsCount = form.product?.variants.length ?? 0;
  const several = optionsCount > 1;

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-8 max-sm:p-5">
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.panels.options}
      </h2>

      {several ? (
        <>
          <p className="m-0 text-[0.95rem] text-dusk-ink">
            {formatPlural(t.options.count, optionsCount, locale)}
          </p>
          <ProductFormOptionsList options={form.product?.variants ?? []} />
        </>
      ) : (
        <>
          <h3 className="m-0 text-[1.05rem] font-bold">{t.options.oneVersion}</h3>
          <ProductFormVersion
            form={form}
            errors={errors}
            index={0}
            saved={optionsCount === 1}
          />
        </>
      )}

      <p className="m-0 text-[0.85rem] leading-relaxed text-dusk-ink">
        {t.fields.priceNote}
      </p>
    </section>
  );
}
