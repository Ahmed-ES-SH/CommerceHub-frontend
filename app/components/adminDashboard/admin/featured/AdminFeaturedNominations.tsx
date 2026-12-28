import AdminFeaturedNext from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNext";
import AdminFeaturedNoNominations from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNoNominations";
import AdminFeaturedTitle from "@/app/components/adminDashboard/admin/featured/AdminFeaturedTitle";
import AdminFeaturedWaiting from "@/app/components/adminDashboard/admin/featured/AdminFeaturedWaiting";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* The oldest nomination, and the others beside it. One nomination fills the whole row. */
export default function AdminFeaturedNominations({
  locale,
  nominated,
  board,
}: {
  locale: Locale;
  nominated: AdminFeaturedProduct[];
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.nominations");
  const [next, ...waiting] = nominated;

  return (
    <section aria-labelledby="featured-nominations-title" className="flex flex-col gap-4">
      <AdminFeaturedTitle as="h2" id="featured-nominations-title">
        {t.title}
      </AdminFeaturedTitle>
      {next ? (
        <div className={cn("grid grid-cols-1 items-start gap-6", waiting.length > 0 && "xl:grid-cols-2")}>
          <AdminFeaturedNext locale={locale} product={next} board={board} />
          {waiting.length > 0 && <AdminFeaturedWaiting locale={locale} waiting={waiting} board={board} />}
        </div>
      ) : (
        <AdminFeaturedNoNominations />
      )}
    </section>
  );
}
