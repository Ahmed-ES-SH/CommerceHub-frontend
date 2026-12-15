import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewWaitingEmpty from "@/app/components/adminDashboard/admin/AdminOverviewWaitingEmpty";
import AdminOverviewWaitingStore from "@/app/components/adminDashboard/admin/AdminOverviewWaitingStore";
import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getAdminStoreQueue } from "@/app/helpers/dashboard/getAdminStores";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The number counts every waiting store; the shopfronts are the three that wait longest. */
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
      className="focus-on-dark flex flex-col justify-between gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 items-center gap-4">
          <span className="tnum font-heading text-[3.5rem] leading-none font-extrabold">
            {formatNumber(queue.total, locale)}
          </span>
          <h2 id="overview-waiting-title" className="font-heading text-[1.45rem] leading-tight font-extrabold">
            {t.title}
          </h2>
        </div>
        <p className="text-[0.94rem] text-ink-haze">{t.oldestFirst}</p>
      </div>
      {/* Always three columns, so one or two shopfronts keep their size. */}
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {queue.data.map((store) => (
          <li key={store.id} className="min-w-0">
            <AdminOverviewWaitingStore locale={locale} store={store} scenario={scenario} />
          </li>
        ))}
      </ul>
      <PillLink
        href={storesHref(locale, { status: "pending" }, scenario)}
        variant="accent"
        className="self-start max-sm:w-full"
      >
        {t.review}
      </PillLink>
    </section>
  );
}
