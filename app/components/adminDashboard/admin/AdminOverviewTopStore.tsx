import Link from "next/link";
import AdminOverviewStorePhoto from "@/app/components/adminDashboard/admin/AdminOverviewStorePhoto";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminTopStore } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  One of the top stores. The link in the name covers the whole box. The photo
  stands beside the text on small screens, and for places 4 and 5 always.
*/
export default function AdminOverviewTopStore({
  locale,
  store,
  rank,
  shareOfFirst,
  beside,
  scenario,
}: {
  locale: Locale;
  store: AdminTopStore;
  rank: number;
  /** Its sales compared with first place, from 0 to 1. */
  shareOfFirst: number;
  beside: boolean;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").topStores;

  return (
    <article
      className={cn(
        "relative flex w-full min-w-0 items-center gap-3 rounded-xl bg-pavement p-3 md:gap-4 md:p-4",
        !beside && "md:flex-col md:items-stretch",
      )}
    >
      <AdminOverviewStorePhoto store={store} beside={beside} />
      <div className="@container flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          <span className="tnum font-heading text-[1.7rem] leading-none font-extrabold">{formatNumber(rank, locale)}</span>
          <AdminStoreTile store={store} className="size-8 text-[0.8rem] font-extrabold" />
          <h3 className="min-w-0 text-[1.08rem] leading-tight font-bold wrap-anywhere">
            <Link
              href={withScenario(routes.admin.store(locale, store.id), scenario)}
              className="after:absolute after:inset-0 after:rounded-xl hover:underline"
            >
              <bdi>{store.name}</bdi>
            </Link>
          </h3>
        </div>
        {store.status === "suspended" && <StatusBadge kind="store" status="suspended" className="self-start" />}
        <p className="tnum font-heading text-[1.3rem] leading-none font-extrabold @min-[16rem]:text-[2rem]">
          <Money cents={store.sales_volume_cents} locale={locale} />
        </p>
        <div aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-pavement-deep">
          <div className="h-full rounded-full bg-night-ink" style={{ width: `${shareOfFirst * 100}%` }} />
        </div>
        <p className="text-[0.9rem] text-dusk-ink">
          {richMessage(t.commission, { amount: <Money cents={store.commission_cents} locale={locale} /> })}
        </p>
      </div>
    </article>
  );
}
