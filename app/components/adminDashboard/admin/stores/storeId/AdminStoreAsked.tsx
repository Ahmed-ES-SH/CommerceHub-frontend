import { CircleX } from "lucide-react";
import AdminStoreChange from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreChange";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreHistory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The newest rejection, beside what the store says now. The old store text
  is not kept, so there is nothing to compare it with (build notes 11).
*/
export default function AdminStoreAsked({
  locale,
  rejection,
}: {
  locale: Locale;
  rejection: AdminStoreHistory;
}) {
  const t = useTranslation("adminStores.details.asked");

  return (
    <AdminStorePanel
      id="store-asked-title"
      title={t.title}
      className="bg-night-ink text-canvas-white max-lg:order-first lg:col-span-3"
    >
      <blockquote
        dir="auto"
        className="flex-1 text-[1.25rem] leading-snug font-semibold whitespace-pre-line wrap-anywhere"
      >
        {rejection.reason}
      </blockquote>
      <p className="flex items-start gap-2 text-[0.92rem] text-ink-haze">
        <CircleX className="mt-0.5 size-[18px] flex-none" aria-hidden="true" focusable="false" />
        <span>
          <AdminStoreChange locale={locale} template={t.by} change={rejection} />
        </span>
      </p>
    </AdminStorePanel>
  );
}
