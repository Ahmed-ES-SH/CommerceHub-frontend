import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminTopStore } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* One ranked store row: rank, 56px picture, name with its share bar, then sales and commission. */
export default function AdminOverviewTopStore({
  locale,
  store,
  rank,
  shareOfFirst,
  scenario,
}: {
  locale: Locale;
  store: AdminTopStore;
  rank: number;
  /** Its sales compared with first place, from 0 to 1. */
  shareOfFirst: number;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").topStores;
  const share = Math.max(0, Math.min(1, shareOfFirst));
  const commission = richMessage(t.commission, {
    amount: <Money cents={store.commission_cents} locale={locale} />,
  });

  return (
    <article className="relative grid min-w-0 grid-cols-[1.5rem_56px_minmax(0,1fr)_auto] items-center gap-4 py-3">
      <span className="tnum self-center font-heading text-[1.2rem] leading-none font-extrabold text-night-ink">
        {rank}
      </span>
      <AdminStoreTile store={store} size={56} className="size-14 rounded-[8px]" />
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="min-w-0 text-[1rem] leading-tight font-bold break-words">
            <Link
              href={withScenario(routes.admin.store(locale, store.id), scenario)}
              className="after:absolute after:inset-0 hover:underline"
            >
              <bdi>{store.name}</bdi>
            </Link>
          </h3>
          {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
        </div>
        <p className="text-[0.82rem] leading-snug whitespace-nowrap text-dusk-ink sm:hidden">
          {commission}
        </p>
        <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-pavement-deep">
          <div className="h-full rounded-full bg-night-ink" style={{ width: `${share * 100}%` }} />
        </div>
      </div>
      <div className="flex min-w-0 flex-col items-end gap-0.5 text-end">
        <p className="tnum leading-tight font-heading text-[1rem] font-extrabold whitespace-nowrap">
          <Money cents={store.sales_volume_cents} locale={locale} />
        </p>
        <p className="hidden text-[0.82rem] leading-snug whitespace-nowrap text-dusk-ink sm:block">
          {commission}
        </p>
      </div>
    </article>
  );
}
