import LocalTime from "@/app/components/global/LocalTime";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "Nominated Dec 9". The caller sets the size and the color. */
export default function AdminFeaturedNominatedDate({
  locale,
  product,
  className,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  className: string;
}) {
  const t = useTranslation("featured.nominations");
  if (!product.featured_nominated_at) return null;

  return (
    <p className={className}>
      {richMessage(t.nominated, {
        date: <LocalTime iso={product.featured_nominated_at} locale={locale} kind="day" />,
      })}
    </p>
  );
}
