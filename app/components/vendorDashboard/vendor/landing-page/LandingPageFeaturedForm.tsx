"use client";

import LandingPageProductsField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageProductsField";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { HiddenProduct } from "@/app/lib/dashboard/landingPage";
import type { SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

/*
  The fields of Featured products (build notes 19). A `lede` from before the
  builder has no field here and stays as it is ("Decided").
*/
export default function LandingPageFeaturedForm({
  form,
  data,
  products,
  hiddenProducts,
  onChange,
}: SectionFormProps<"featured_products"> & {
  products: ProductCard[];
  hiddenProducts: HiddenProduct[];
}) {
  const t = useTranslation("landingPage.fields");

  return (
    <>
      <LandingPageTextField
        form={form}
        field="heading"
        label={t.heading}
        value={data.heading}
        limit={storeSectionLimits.featured_products.heading}
        onChange={(heading) => onChange({ heading })}
      />
      <LandingPageProductsField
        form={form}
        productIds={data.product_ids}
        products={products}
        hiddenProducts={hiddenProducts}
        onChange={(product_ids) => onChange({ product_ids })}
      />
    </>
  );
}
