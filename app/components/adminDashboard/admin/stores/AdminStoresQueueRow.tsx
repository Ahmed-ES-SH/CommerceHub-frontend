import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import LocalTime from "@/app/components/global/LocalTime";
import PillLink from "@/app/components/global/PillLink";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* One waiting store as a compact row; only the first row carries the marigold action. */
export default function AdminStoresQueueRow({
  locale,
  store,
  scenario,
  first,
}: {
  locale: Locale;
  store: AdminStoreRow;
  scenario: string;
  first: boolean;
}) {
  const t = getTranslations(locale, "adminStores").queue;

  return (
    <div className="grid min-w-0 grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4 py-4 max-sm:grid-cols-[64px_minmax(0,1fr)] max-sm:items-start">
      <AdminStoreTile store={store} size={96} className="h-16 w-24 rounded-[8px] max-sm:w-16" />
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="min-w-0 text-[1.02rem] leading-tight font-bold wrap-anywhere">
            <bdi>{store.name}</bdi>
          </h3>
          <span className="inline-flex min-h-6 items-center rounded-full border border-kerb-line px-2 text-[0.78rem] font-semibold text-dusk-ink">
            {store.sent_again ? t.sentAgainAfterRejection : t.firstTime}
          </span>
        </div>
        <p dir="auto" className="line-clamp-1 text-start text-[0.9rem] leading-snug text-dusk-ink wrap-anywhere">
          <bdi>{store.description}</bdi>
        </p>
        <p className="flex flex-wrap items-center gap-x-2 text-[0.82rem] text-dusk-ink">
          <bdi>{store.owner_name}</bdi>
          <span aria-hidden="true">·</span>
          <span>
            {store.sent_again ? t.sentAgain : t.sent}{" "}
            <LocalTime iso={store.last_submitted_at} locale={locale} kind="date" />
          </span>
        </p>
      </div>
      <PillLink
        href={withScenario(routes.admin.store(locale, store.id), scenario)}
        variant={first ? "accent" : "line"}
        className="min-h-11 max-sm:col-start-2 max-sm:w-full"
      >
        {t.review}
        <span className="sr-only"> <bdi>{store.name}</bdi></span>
      </PillLink>
    </div>
  );
}
