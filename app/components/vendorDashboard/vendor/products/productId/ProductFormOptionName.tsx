"use client";

import { Fragment } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormVersionValues } from "@/app/lib/dashboard/productFormSchema";

/** An option's name on the page, "Small, Oat", with each value in its own direction. */
export default function ProductFormOptionName({
  attributes,
}: {
  attributes: ProductFormVersionValues["attributes"];
}) {
  const t = useTranslation("productForm.options");
  const joiner = useTranslation("common.listJoiner");
  if (attributes.length === 0) return t.unnamed;

  return attributes.map(({ kind, value }, index) => (
    <Fragment key={kind}>
      {index > 0 && joiner}
      <bdi>{value}</bdi>
    </Fragment>
  ));
}
