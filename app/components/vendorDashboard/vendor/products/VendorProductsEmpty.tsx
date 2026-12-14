"use client";

import EmptyPanel from "@/app/components/global/EmptyPanel";
import PillLink from "@/app/components/global/PillLink";
import { productsHref } from "@/app/helpers/dashboard/vendorProductsView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductStatus } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The three ways the list is empty (build notes 5): the store has no
  products yet, a search found none, or a filter holds none. The word the
  seller typed can be in either script, so it sits in <bdi>.
*/
export default function VendorProductsEmpty({
  locale,
  status,
  q,
  noProducts,
  readOnly,
  scenario,
}: {
  locale: Locale;
  status: VendorProductStatus | null;
  q: string;
  /** The store holds no products at all. */
  noProducts: boolean;
  readOnly: boolean;
  scenario: string;
}) {
  const t = useTranslation("vendorProducts.empty");

  if (noProducts) {
    return (
      <EmptyPanel
        title={t.noProducts.title}
        body={t.noProducts.body}
        action={
          readOnly ? null : (
            <PillLink variant="accent" href={routes.vendor.newProduct(locale)} className="mt-5">
              {t.noProducts.action}
            </PillLink>
          )
        }
      />
    );
  }

  if (q) {
    return (
      <EmptyPanel
        title={richMessage(t.noResults.title, { term: <bdi>{q}</bdi> })}
        body={t.noResults.body}
        action={
          <PillLink variant="line" href={productsHref(locale, { status }, scenario)} className="mt-5">
            {t.noResults.clear}
          </PillLink>
        }
      />
    );
  }

  return (
    <EmptyPanel
      title={t.inFilter.title}
      body={t.inFilter.body}
      action={
        <PillLink variant="line" href={productsHref(locale, {}, scenario)} className="mt-5">
          {t.inFilter.clear}
        </PillLink>
      }
    />
  );
}
