import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewWaitingEmpty from "@/app/components/adminDashboard/admin/AdminOverviewWaitingEmpty";
import AdminOverviewWaitingStore from "@/app/components/adminDashboard/admin/AdminOverviewWaitingStore";
import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getAdminStoreQueue } from "@/app/helpers/dashboard/getAdminStores";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The number counts every waiting store; the shopfronts are the three that
  wait longest. More than three leaves the rest behind "Review stores".
*/
export default async function AdminOverviewWaiting({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").waiting;
  let queue: Awaited<ReturnType<typeof getAdminStoreQueue>>;
  try {
    queue = await getAdminStoreQueue(address);
  } catch (error) {
    console.error(error);
    return <AdminOverviewFailure part="waiting" />;
  }
  if (queue.total === 0) return <AdminOverviewWaitingEmpty locale={locale} scenario={scenario} />;

  return (
    <section
      aria-labelledby="overview-waiting-title"
      className="focus-on-dark flex flex-col gap-4 rounded-[14px] bg-night-ink p-5 text-canvas-white max-sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="tnum inline-flex min-h-7 items-center rounded-full bg-canvas-white px-2.5 text-sm font-bold text-night-ink">
            {queue.total}
          </span>
          <h2 id="overview-waiting-title" className="text-[1.15rem] leading-tight font-bold wrap-anywhere">
            {t.title}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3 max-sm:w-full max-sm:justify-between">
          <p className="text-[0.9rem] text-ink-haze">{t.oldestFirst}</p>
          <PillLink
            href={storesHref(locale, { status: "pending" }, scenario)}
            variant="accent"
            className="min-h-11 max-sm:hidden"
          >
            {t.review}
          </PillLink>
        </div>
      </div>
      <ul className="grid grid-cols-1 items-start gap-4 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:gap-6">
        {queue.data.map((store) => (
          <li key={store.id} className="min-w-0">
            <AdminOverviewWaitingStore locale={locale} store={store} scenario={scenario} />
          </li>
        ))}
      </ul>
      <PillLink
        href={storesHref(locale, { status: "pending" }, scenario)}
        variant="accent"
        className="min-h-11 w-full sm:hidden"
      >
        {t.review}
      </PillLink>
    </section>
  );
}
