import Link from "next/link";
import AdminStoresFailure from "@/app/components/adminDashboard/admin/stores/AdminStoresFailure";
import AdminStoresQueueCard from "@/app/components/adminDashboard/admin/stores/AdminStoresQueueCard";
import AdminStoresQueueEmpty from "@/app/components/adminDashboard/admin/stores/AdminStoresQueueEmpty";
import { getAdminStoreQueue } from "@/app/helpers/dashboard/getAdminStores";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

// One card takes the row alone, two share it, three fill it.
const GRID_BY_COUNT: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
  3: "lg:grid-cols-3",
};

/*
  The stores waiting for review, the longest wait first: a dark panel with up
  to three cards. It does not follow the filters or the page below it. A
  failed load says so; it never shows "No stores to review" (build notes 11).
*/
export default async function AdminStoresQueue({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminStores").queue;
  let queue: Awaited<ReturnType<typeof getAdminStoreQueue>>;
  try {
    queue = await getAdminStoreQueue(address);
  } catch {
    return <AdminStoresFailure part="queue" />;
  }
  if (queue.total === 0) return <AdminStoresQueueEmpty locale={locale} />;

  const { data, total } = queue;
  return (
    <section aria-labelledby="stores-queue-title" className="flex flex-col gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-4">
          <span className="tnum font-heading text-[2.6rem] leading-none font-extrabold text-marigold">{formatNumber(total, locale)}</span>
          <h2 id="stores-queue-title" className="text-headline">{t.title}</h2>
        </div>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.92rem] font-semibold text-ink-haze">
          <span>{t.oldestFirst}</span>
          {total > data.length && (
            <Link
              href={storesHref(locale, { status: "pending" }, scenario)}
              className="inline-flex min-h-11 items-center text-canvas-white underline underline-offset-4 hover:text-marigold"
            >
              {formatMessage(t.seeAll, { count: formatNumber(total, locale) })}
            </Link>
          )}
        </p>
      </div>
      <ul className={cn("grid grid-cols-1 items-stretch gap-5", GRID_BY_COUNT[data.length])}>
        {data.map((store, index) => (
          <li key={store.id} className="flex">
            <AdminStoresQueueCard locale={locale} store={store} scenario={scenario} alone={data.length === 1} first={index === 0} />
          </li>
        ))}
      </ul>
    </section>
  );
}
