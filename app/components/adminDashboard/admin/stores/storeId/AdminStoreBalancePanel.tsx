import { CircleAlert } from "lucide-react";
import Link from "next/link";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The same amounts as the Payouts page, and three counts. A store that was
  never approved has no orders or payouts to open, so it gets the sentence
  in place of the links.
*/
export default function AdminStoreBalancePanel({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminStoreDetails;
  scenario: string;
}) {
  const t = useTranslation("adminStores.details.balance");
  const { available_cents, pending_cents, paid_out_cents } = store.balance;
  const isNegative = available_cents < 0;
  const ordersHref = withScenario(routes.admin.orders(locale, { store: store.slug }), scenario);

  return (
    <AdminStorePanel id="store-balance-title" title={t.title} className="order-5 lg:order-none">
      <dl className="grid grid-cols-3 divide-x divide-kerb-line rtl:divide-x-reverse">
        <MoneyCell label={t.available} cents={available_cents} locale={locale} className="pe-3" />
        <MoneyCell label={t.pending} cents={pending_cents} locale={locale} className="px-3" />
        <MoneyCell label={t.paidOut} cents={paid_out_cents} locale={locale} className="ps-3" />
      </dl>
      {isNegative && (
        <p className="flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick">
          <CircleAlert className="mt-0.5 size-[18px] flex-none" aria-hidden="true" focusable="false" />
          {t.negative}
        </p>
      )}
      <dl className="grid auto-rows-fr divide-y divide-kerb-line border-t border-kerb-line">
        <CountRow label={t.products} count={store.product_count} locale={locale} />
        <CountRow
          label={t.orders}
          count={store.order_count}
          locale={locale}
          href={store.ever_approved ? ordersHref : undefined}
          linkLabel={store.ever_approved ? formatMessage(t.ordersLink, { store: store.name }) : undefined}
        />
        <CountRow
          label={t.subscribers}
          hint={t.subscribersHint}
          count={store.subscriber_count}
          locale={locale}
        />
      </dl>
      {store.ever_approved ? (
        <PillLink
          href={withScenario(routes.admin.payouts(locale, { store: store.slug }), scenario)}
          variant="line"
          className="min-h-11 self-start"
        >
          {t.seePayouts}
        </PillLink>
      ) : (
        <p className="text-[0.88rem] text-dusk-ink">{t.notOpenYet}</p>
      )}
    </AdminStorePanel>
  );
}

function MoneyCell({
  label,
  cents,
  locale,
  className,
}: {
  label: string;
  cents: number;
  locale: Locale;
  className: string;
}) {
  const negative = cents < 0;

  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className}`}>
      <dt className="text-[0.8rem] font-semibold text-dusk-ink">{label}</dt>
      <dd className={`tnum text-base font-bold ${negative ? "text-error-brick" : "text-night-ink"}`}>
        <Money cents={cents} locale={locale} />
      </dd>
    </div>
  );
}

function CountRow({
  label,
  hint,
  count,
  locale,
  href,
  linkLabel,
}: {
  label: string;
  hint?: string;
  count: number;
  locale: Locale;
  href?: string;
  linkLabel?: string;
}) {
  const number = formatNumber(count, locale);

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt>
        <span className="block text-[0.9rem] font-semibold text-night-ink">{label}</span>
        {hint && <span className="block text-[0.8rem] text-dusk-ink">{hint}</span>}
      </dt>
      <dd className="tnum font-heading text-[1.4rem] leading-none font-extrabold text-night-ink">
        {href ? (
          <Link
            href={href}
            scroll={false}
            aria-label={linkLabel}
            className="relative inline-block text-awning-cobalt hover:underline after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']"
          >
            {number}
          </Link>
        ) : (
          number
        )}
      </dd>
    </div>
  );
}
