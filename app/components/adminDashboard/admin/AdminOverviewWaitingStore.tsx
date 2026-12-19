import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import LocalTime from "@/app/components/global/LocalTime";
import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  One waiting store as a link to its review. From a tablet up the drawn
  shopfront shows the name; on a phone the 64px picture and the full name
  stand in one row, so stores with similar names stay distinguishable.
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
      className="group flex min-w-0 items-center gap-4 md:flex-col md:items-stretch md:gap-3"
    >
      <StoreFrontPreview
        name={store.name}
        color={store.theme.primary_color}
        face={store.theme.face}
        openingSoon={t.openingSoon}
        photoUrl={store.hero_image?.url}
        className="h-[140px] max-md:hidden"
      />
      <AdminStoreTile store={store} size={64} className="size-16 max-md:rounded-[8px] md:hidden" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="text-[1.02rem] leading-tight font-bold wrap-anywhere group-hover:underline">
          <bdi>{store.name}</bdi>
        </h3>
        <p
          dir="auto"
          className="line-clamp-2 text-start text-[0.9rem] leading-snug text-ink-haze wrap-anywhere"
        >
          <bdi>{store.description}</bdi>
        </p>
        <p className="text-[0.82rem] text-ink-haze">
          {richMessage(store.sent_again ? t.sentAgain : t.sent, {
            date: <LocalTime iso={store.last_submitted_at} locale={locale} kind="day" />,
          })}
        </p>
      </div>
    </Link>
  );
}
