import { Star } from "lucide-react";
import AdminFeaturedActions from "@/app/components/adminDashboard/admin/featured/AdminFeaturedActions";
import AdminFeaturedPhoto from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPhoto";
import AdminFeaturedPrice from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPrice";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* One match: the badge when it is featured, "Approve" when it is nominated, else "Feature". */
export default function AdminFeaturedResult({
  locale,
  product,
  board,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.search");

  return (
    <li className="flex items-center gap-4 rounded-xl bg-canvas-white p-4">
      <AdminFeaturedPhoto product={product} size="item" />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
        <h3
          id={ADMIN_FEATURED_IDS.result(product.id)}
          tabIndex={-1}
          className="scroll-mt-40 text-[0.98rem] leading-snug font-bold"
        >
          <bdi>{product.name}</bdi>
        </h3>
        <AdminFeaturedPrice locale={locale} product={product} className="text-[1.05rem]" />
        <AdminOrderStoreLabel store={product.store} />
        <div className="flex min-h-11 items-center">
          {product.featured_status === "approved" ? (
            <p className="inline-flex min-h-7 items-center gap-1.5 rounded-full border-[1.5px] border-night-ink px-2.5 text-[0.85rem] leading-tight font-semibold">
              <Star className="size-3.5 shrink-0 fill-current" aria-hidden="true" focusable="false" />
              {t.featured}
            </p>
          ) : (
            <AdminFeaturedActions
              product={product}
              place="search"
              decisions={[product.featured_status === "nominated" ? "approve" : "feature"]}
              board={board}
            />
          )}
        </div>
      </div>
    </li>
  );
}
