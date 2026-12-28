"use client";

import LocalTime from "@/app/components/global/LocalTime";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Stock, category and nomination day, each its own item. */
export default function AdminFeaturedFacts({
  locale,
  product,
  className,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  className?: string;
}) {
  const t = useTranslation("featured.facts");
  const category = product.category_name;

  return (
    <dl className={className}>
      <div className="flex flex-wrap gap-x-2">
        <dt className="font-semibold">{t.stock}</dt>
        <dd className="tnum">{formatNumber(product.available, locale)}</dd>
      </div>
      {category && (
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-semibold">{t.category}</dt>
          <dd><bdi>{category}</bdi></dd>
        </div>
      )}
      {product.featured_nominated_at && (
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-semibold">{t.nominated}</dt>
          <dd><LocalTime iso={product.featured_nominated_at} locale={locale} kind="day" /></dd>
        </div>
      )}
    </dl>
  );
}
