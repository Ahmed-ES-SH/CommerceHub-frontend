import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  One price, or "from" and the lowest of several. A reduced price stands alone
  (build notes 14). A product without a price shows none.
*/
export default function AdminFeaturedPrice({
  locale,
  product,
  className,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  className?: string;
}) {
  const from = useTranslation("featured.priceFrom");
  if (product.price_from_cents === null) return null;
  const price = <Money cents={product.price_from_cents} locale={locale} />;

  return (
    <p className={cn("tnum font-heading leading-tight font-extrabold [font-stretch:115%]", className)}>
      {product.has_price_range ? richMessage(from, { price }) : price}
    </p>
  );
}
