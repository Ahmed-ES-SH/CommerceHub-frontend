import { EyeOff } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import type { FeaturedVisibility } from "@/app/helpers/dashboard/adminFeaturedView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "Since Dec 11", or in its place the reason why the home page leaves the product out. */
export default function AdminFeaturedNowNote({
  locale,
  product,
  visibility,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  visibility: FeaturedVisibility;
}) {
  const t = useTranslation("featured.now");

  if (visibility !== "shown") {
    return (
      <p className="flex items-start gap-1.5 text-[0.84rem] leading-snug font-semibold text-night-ink">
        <EyeOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
        <span>{t[visibility]}</span>
      </p>
    );
  }
  if (!product.featured_at) return null;
  return (
    <p className="text-[0.84rem] leading-snug text-dusk-ink">
      {richMessage(t.since, { date: <LocalTime iso={product.featured_at} locale={locale} kind="day" /> })}
    </p>
  );
}
