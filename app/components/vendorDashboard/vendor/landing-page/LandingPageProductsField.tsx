"use client";

import { useState } from "react";
import PillButton from "@/app/components/global/PillButton";
import LandingPageAnnouncement from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageAnnouncement";
import LandingPageItemGroup from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageItemGroup";
import LandingPageProductRow from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageProductRow";
import LandingPageProductsDialog from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageProductsDialog";
import { itemActionId, sectionFieldId } from "@/app/helpers/dashboard/landingPageFocus";
import { moveItem } from "@/app/helpers/dashboard/moveItem";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useSectionItems } from "@/app/hooks/dashboard/useSectionItems";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { HiddenProduct } from "@/app/lib/dashboard/landingPage";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const FIELD = "product_ids";

/* The chosen products in the seller's order, and the dialog that chooses them (build notes 19). */
export default function LandingPageProductsField({
  form,
  productIds,
  products,
  hiddenProducts,
  onChange,
}: {
  form: SectionFormFields;
  productIds: string[];
  /** The store's active products. */
  products: ProductCard[];
  hiddenProducts: HiddenProduct[];
  onChange: (productIds: string[]) => void;
}) {
  const t = useTranslation("landingPage.products");
  const items = useTranslation("landingPage.items");
  const locale = useLocale();
  const [choosing, setChoosing] = useState(false);
  const list = useSectionItems(form.sectionId, FIELD, productIds.length);
  const chooseId = sectionFieldId(form.sectionId, FIELD);

  function move(index: number, direction: "up" | "down", name: string) {
    const place = index + (direction === "up" ? -1 : 1);
    onChange(moveItem(productIds, index, place));
    list.itemMoved(name, place, direction);
  }

  function remove(index: number, name: string) {
    onChange(productIds.filter((_, place) => place !== index));
    list.itemRemoved(name, [
      itemActionId(form.sectionId, `${FIELD}.${index}`, "remove"),
      itemActionId(form.sectionId, `${FIELD}.${index - 1}`, "remove"),
      chooseId,
    ]);
  }

  return (
    <LandingPageItemGroup
      form={form}
      field={FIELD}
      label={t.label}
      counter={formatMessage(items.chosen, {
        count: formatNumber(productIds.length, locale),
        total: formatNumber(storeSectionLimits.featured_products.product_ids, locale),
      })}
    >
      {productIds.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {productIds.map((id, index) => (
            <LandingPageProductRow
              key={id}
              form={form}
              path={`${FIELD}.${index}`}
              product={products.find((product) => product.id === id)}
              hiddenProduct={hiddenProducts.find((product) => product.id === id)}
              first={index === 0}
              last={index === productIds.length - 1}
              onMove={(direction, name) => move(index, direction, name)}
              onRemove={(name) => remove(index, name)}
            />
          ))}
        </ul>
      )}
      <PillButton
        id={chooseId}
        variant="line"
        disabled={form.disabled}
        onClick={() => setChoosing(true)}
        className="min-h-11 w-full"
      >
        {t.choose}
      </PillButton>
      <LandingPageAnnouncement announcement={list.announcement} />
      <LandingPageProductsDialog
        open={choosing && !form.disabled}
        products={products}
        currentIds={productIds}
        onClose={() => setChoosing(false)}
        onUse={onChange}
      />
    </LandingPageItemGroup>
  );
}
