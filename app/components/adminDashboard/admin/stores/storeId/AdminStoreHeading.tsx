import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import AdminStoreChange from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreChange";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import StatusBadge from "@/app/components/global/StatusBadge";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The way back, the store's tile and name, its newest status change and its badge. */
export default function AdminStoreHeading({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminStoreDetails;
  scenario: string;
}) {
  const t = useTranslation("adminStores.details");
  const newest = store.status_history[0];

  return (
    <div className="flex flex-col gap-3">
      <Link
        href={withScenario(routes.admin.stores(locale), scenario)}
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
      >
        <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" focusable="false" />
        {t.back}
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <AdminStoreTile
            store={store}
            className="size-[72px] font-heading text-[1.75rem] font-extrabold max-sm:size-14 max-sm:text-[1.3rem]"
          />
          <div className="min-w-0">
            <h1 className="text-headline wrap-anywhere text-night-ink">
              <bdi>{store.name}</bdi>
            </h1>
            {newest && (
              <p className="pt-1.5 text-[0.98rem] text-dusk-ink">
                <AdminStoreChange locale={locale} template={t.line[newest.action]} change={newest} />
              </p>
            )}
          </div>
        </div>
        <StatusBadge kind="store" status={store.status} />
      </div>
    </div>
  );
}
