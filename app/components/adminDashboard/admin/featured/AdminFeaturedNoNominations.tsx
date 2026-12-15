import { CircleCheck } from "lucide-react";
import AdminFeaturedTitle from "@/app/components/adminDashboard/admin/featured/AdminFeaturedTitle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";

/* Its title has the id of "Next to decide", so the focus finds it after the last decision. */
export default function AdminFeaturedNoNominations() {
  const t = useTranslation("featured.nominations");

  return (
    <div className="focus-on-dark flex flex-col items-start gap-4 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4">
      <CircleCheck className="size-14 text-marigold" aria-hidden="true" focusable="false" />
      <div className="flex flex-col gap-1.5">
        <AdminFeaturedTitle as="h3" id={ADMIN_FEATURED_IDS.nextTitle}>
          {t.emptyTitle}
        </AdminFeaturedTitle>
        <p className="text-ink-haze">{t.emptyText}</p>
      </div>
    </div>
  );
}
