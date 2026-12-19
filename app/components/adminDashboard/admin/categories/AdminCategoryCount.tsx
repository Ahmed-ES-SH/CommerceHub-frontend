import Link from "next/link";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "4 products". Shoppers can filter the stores by a main category only, so
  just its number is a link, and only when there is something to see.
*/
export default function AdminCategoryCount({ locale, category }: { locale: Locale; category: AdminCategory }) {
  const t = useTranslation("categories");
  const products = formatPlural(t.counts.products, category.product_count, locale);

  if (category.parent_id !== null || !category.is_active || category.product_count === 0) {
    return <p className="tnum text-sm whitespace-nowrap text-dusk-ink">{products}</p>;
  }
  return (
    <p className="tnum text-sm whitespace-nowrap">
      <Link
        href={`${routes.stores(locale)}?category=${encodeURIComponent(category.slug)}`}
        className="inline-flex min-h-11 items-center font-semibold text-awning-cobalt hover:underline"
      >
        {products}
        <span className="sr-only"> {t.list.seeStores}</span>
      </Link>
    </p>
  );
}
