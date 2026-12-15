"use client";

import { ImageOff } from "lucide-react";
import Money from "@/app/components/global/Money";
import LandingPageHiddenNote from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageHiddenNote";
import LandingPageItemActions from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageItemActions";
import VendorProductThumb from "@/app/components/vendorDashboard/shared/VendorProductThumb";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { HiddenProduct } from "@/app/lib/dashboard/landingPage";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

/*
  One chosen product (build notes 19). A product that was archived or deleted
  keeps its row with a warning in place of the price, so the seller can
  remove it. An archived one still has its name and photo.
*/
export default function LandingPageProductRow({
  form,
  path,
  product,
  hiddenProduct,
  first,
  last,
  onMove,
  onRemove,
}: {
  form: SectionFormFields;
  path: string;
  /** The product as shoppers see it, if they do. */
  product: ProductCard | undefined;
  hiddenProduct: HiddenProduct | undefined;
  first: boolean;
  last: boolean;
  onMove: (direction: "up" | "down", name: string) => void;
  onRemove: (name: string) => void;
}) {
  const t = useTranslation("landingPage.products");
  const locale = useLocale();
  const known = product ?? hiddenProduct;
  const name = known?.name ?? t.deleted;
  const spokenName = isolate(name);

  return (
    <li className="flex flex-wrap items-center gap-2.5 rounded-xl border border-kerb-line p-2">
      <span className="flex min-w-0 flex-1 basis-48 items-center gap-3">
        {known ? (
          <VendorProductThumb product={known} size="table" />
        ) : (
          <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-pavement-deep text-night-ink">
            <ImageOff className="size-6" aria-hidden="true" focusable="false" />
          </span>
        )}
        <span className="flex min-w-0 flex-col gap-0.5">
          <bdi className="text-[0.92rem] leading-tight font-bold wrap-anywhere text-night-ink">
            {name}
          </bdi>
          {product ? (
            <Money
              cents={product.price_from_cents}
              locale={locale}
              className="tnum self-start text-[0.85rem] text-dusk-ink"
            />
          ) : (
            <LandingPageHiddenNote>{t.hidden}</LandingPageHiddenNote>
          )}
        </span>
      </span>
      <LandingPageItemActions
        form={form}
        path={path}
        name={spokenName}
        first={first}
        last={last}
        onMove={(direction) => onMove(direction, spokenName)}
        onRemove={() => onRemove(spokenName)}
      />
    </li>
  );
}
