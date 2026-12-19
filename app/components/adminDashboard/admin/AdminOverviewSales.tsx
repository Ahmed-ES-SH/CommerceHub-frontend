import Link from "next/link";
import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewSplit from "@/app/components/adminDashboard/admin/AdminOverviewSplit";
import Money from "@/app/components/global/Money";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getAdminSales } from "@/app/helpers/dashboard/getAdminOverview";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminSales } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

const CELL_BORDERS = [
  "border-e border-b lg:border-b-0",
  "border-b lg:border-e lg:border-b-0",
  "border-e",
  "",
];

/* The all-time totals as one strip of four cells, then where the money went. */
export default async function AdminOverviewSales({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").sales;
  let sales: AdminSales;
  try {
    sales = await getAdminSales(address);
  } catch (error) {
    console.error(error);
    return <AdminOverviewFailure part="sales" />;
  }
  // After a payout there is something to show, even when every sale was refunded.
  const nothingSold = sales.sales_volume_cents === 0 && sales.payout_count === 0;

  if (nothingSold) {
    return (
      <section className="flex min-w-0 flex-col gap-1.5 border-t-2 border-night-ink pt-4 text-night-ink">
        <h2 className="text-[1.15rem] leading-tight font-bold">{t.noneTitle}</h2>
        <p className="text-sm text-dusk-ink">{t.noneText}</p>
      </section>
    );
  }

  const stats = [
    {
      id: "volume",
      label: t.volume,
      text: t.volumeText,
      value: <Money cents={sales.sales_volume_cents} locale={locale} />,
    },
    {
      id: "commission",
      label: t.commission,
      text: t.commissionText,
      value: <Money cents={sales.commission_cents} locale={locale} />,
    },
    {
      id: "orders",
      label: t.orders,
      text: t.ordersText,
      value: formatNumber(sales.orders_total, locale),
      href: routes.admin.orders(locale),
      linkLabel: t.ordersLink,
    },
    {
      id: "stores",
      label: t.openStores,
      text: t.openStoresText,
      value: formatNumber(sales.active_stores, locale),
      href: storesHref(locale, { status: "active" }, scenario),
      linkLabel: t.openStoresLink,
    },
  ];

  return (
    <>
      <section aria-label={t.label} className="flex min-w-0 flex-col gap-2">
        <div className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-kerb-line bg-canvas-white lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={cn("flex min-w-0 flex-col gap-1 border-kerb-line p-4 sm:p-5", CELL_BORDERS[index])}
            >
              <p className="text-[0.84rem] font-semibold text-dusk-ink">{stat.label}</p>
              <p className="tnum leading-none font-heading text-[1.35rem] font-extrabold text-night-ink sm:text-[1.9rem]">
                {stat.href ? (
                  <Link
                    href={stat.href}
                    scroll={false}
                    className="relative inline-block hover:text-awning-cobalt hover:underline after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']"
                  >
                    {stat.value}
                    <span className="sr-only"> {stat.linkLabel}</span>
                  </Link>
                ) : (
                  stat.value
                )}
              </p>
              <p className="text-sm leading-snug text-dusk-ink">{stat.text}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-dusk-ink">{t.since}</p>
      </section>
      <AdminOverviewSplit locale={locale} sales={sales} scenario={scenario} />
    </>
  );
}
