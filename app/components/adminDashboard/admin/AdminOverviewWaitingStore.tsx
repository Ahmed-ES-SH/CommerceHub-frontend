import Link from "next/link";
import AdminOverviewSmallFront from "@/app/components/adminDashboard/admin/AdminOverviewSmallFront";
import LocalTime from "@/app/components/global/LocalTime";
import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  One waiting store, as a link to its review. On small screens it is a row
  with a small shopfront; from there up the shopfront itself shows the name,
  so the heading is only for screen readers.
*/
export default function AdminOverviewWaitingStore({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminStoreRow;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").waiting;

  return (
    <Link
      href={withScenario(routes.admin.store(locale, store.id), scenario)}
      className="group flex items-center gap-4 rounded-lg md:flex-col md:items-stretch md:gap-3"
    >
      <StoreFrontPreview
        name={store.name}
        color={store.theme.primary_color}
        face={store.theme.face}
        openingSoon={t.openingSoon}
        className="h-[180px] max-md:hidden"
      />
      <AdminOverviewSmallFront store={store} className="md:hidden" />
      <div className="flex min-w-0 flex-col gap-0.5">
        <h3 className="font-bold wrap-anywhere md:sr-only">
          <bdi>{store.name}</bdi>
        </h3>
        <p className="line-clamp-1 text-[0.95rem] font-semibold group-hover:underline">
          <bdi>{store.description}</bdi>
        </p>
        <p className="text-[0.85rem] text-ink-haze">
          {richMessage(store.sent_again ? t.sentAgain : t.sent, {
            date: <LocalTime iso={store.last_submitted_at} locale={locale} kind="day" />,
          })}
        </p>
      </div>
    </Link>
  );
}
