import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewTopStore from "@/app/components/adminDashboard/admin/AdminOverviewTopStore";
import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getAdminTopStores } from "@/app/helpers/dashboard/getAdminOverview";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminTopStore } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

// Five stores stand as three and two; fewer share one row in equal boxes.
const GRID_BY_COUNT: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
  5: "md:grid-cols-6",
};

/* The stores that sold the most. Before the first sale the sales part says why there are none. */
export default async function AdminOverviewTopStores({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").topStores;
  let stores: AdminTopStore[];
  try {
    stores = await getAdminTopStores(address);
  } catch (error) {
    console.error(error);
    return <AdminOverviewFailure part="topStores" />;
  }
  if (stores.length === 0) return null;

  const full = stores.length === 5;
  return (
    <section
      aria-labelledby="overview-top-stores-title"
      className="flex flex-col gap-6 rounded-2xl border border-kerb-line bg-canvas-white p-6 text-night-ink max-sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 id="overview-top-stores-title" className="font-heading text-[1.45rem] leading-tight font-extrabold">
            {t.title}
          </h2>
          <p className="text-[0.94rem] text-dusk-ink">{t.subtitle}</p>
        </div>
        <PillLink href={storesHref(locale, {}, scenario)} className="min-h-11">
          {t.seeAll}
        </PillLink>
      </div>
      <ol className={cn("grid grid-cols-1 gap-5", GRID_BY_COUNT[stores.length])}>
        {stores.map((store, index) => {
          const beside = full && index >= 3;
          return (
            <li key={store.id} className={cn("flex min-w-0", full && (beside ? "md:col-span-3" : "md:col-span-2"))}>
              <AdminOverviewTopStore
                locale={locale}
                store={store}
                rank={index + 1}
                shareOfFirst={store.sales_volume_cents / stores[0].sales_volume_cents}
                beside={beside}
                scenario={scenario}
              />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
