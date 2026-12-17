import type { Ref } from "react";
import AdminStoreChange from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreChange";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import PillLink from "@/app/components/global/PillLink";
import StatusBadge from "@/app/components/global/StatusBadge";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The way back, the store's tile and name, its newest change, badge and live-store link. */
export default function AdminStoreHeading({
  locale,
  store,
  scenario,
  titleRef,
}: {
  locale: Locale;
  store: AdminStoreDetails;
  scenario: string;
  titleRef: Ref<HTMLSpanElement>;
}) {
  const t = useTranslation("adminStores.details");
  const newest = store.status_history[0];

  return (
    <DashboardPageHeading
      back={{ href: withScenario(routes.admin.stores(locale), scenario), label: t.back }}
      leading={<AdminStoreTile store={store} size={56} className="size-14 rounded-[8px]" />}
      title={
        <span ref={titleRef} tabIndex={-1} className="outline-none">
          <bdi>{store.name}</bdi>
        </span>
      }
      description={
        newest ? <AdminStoreChange locale={locale} template={t.line[newest.action]} change={newest} /> : undefined
      }
      action={
        <>
          {store.status === "active" && <span className="text-sm text-dusk-ink max-sm:hidden">{t.decision.activeText}</span>}
          <StatusBadge kind="store" status={store.status} />
          {store.status === "active" && (
            <PillLink href={withScenario(routes.store(locale, store.slug), scenario)} variant="line" className="min-h-11">
              {t.decision.view}
            </PillLink>
          )}
        </>
      }
    />
  );
}
