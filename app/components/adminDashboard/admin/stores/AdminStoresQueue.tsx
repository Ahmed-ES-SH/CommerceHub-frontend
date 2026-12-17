import Link from "next/link";
import AdminStoresFailure from "@/app/components/adminDashboard/admin/stores/AdminStoresFailure";
import AdminStoresQueueRow from "@/app/components/adminDashboard/admin/stores/AdminStoresQueueRow";
import AdminStoresQueueEmpty from "@/app/components/adminDashboard/admin/stores/AdminStoresQueueEmpty";
import { getAdminStoreQueue } from "@/app/helpers/dashboard/getAdminStores";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The stores waiting for review, the longest wait first, as compact rows. */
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
  } catch (error) {
    console.error(error);
    return <AdminStoresFailure part="queue" />;
  }
  if (queue.total === 0) return <AdminStoresQueueEmpty locale={locale} />;

  const { data, total } = queue;
  return (
    <section aria-labelledby="stores-queue-title" className="flex min-w-0 flex-col gap-3 border-t-2 border-night-ink pt-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <h2 id="stores-queue-title" className="text-[1.15rem] leading-tight font-bold wrap-anywhere">
            {t.title}
          </h2>
          <span className="tnum inline-flex min-h-6 items-center rounded-full bg-night-ink px-2.5 text-sm font-bold text-canvas-white">
            {formatNumber(total, locale)}
          </span>
          <p className="text-[0.9rem] text-dusk-ink">{t.oldestFirst}</p>
        </div>
        {total > data.length && (
          <Link
            href={storesHref(locale, { status: "pending" }, scenario)}
            className="inline-flex min-h-11 items-center text-[0.92rem] font-semibold text-awning-cobalt underline-offset-4 hover:underline"
          >
            {formatMessage(t.seeAll, { count: formatNumber(total, locale) })}
          </Link>
        )}
      </div>
      <ul className="divide-y divide-kerb-line border-t border-kerb-line">
        {data.map((store, index) => (
          <li key={store.id}>
            <AdminStoresQueueRow locale={locale} store={store} scenario={scenario} first={index === 0} />
          </li>
        ))}
      </ul>
    </section>
  );
}
