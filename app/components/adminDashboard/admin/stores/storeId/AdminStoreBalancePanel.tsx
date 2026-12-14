import { CircleAlert, Clock, Landmark, Mail, Package, ReceiptText, Wallet, type LucideIcon } from "lucide-react";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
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

  return (
    <AdminStorePanel
      id="store-balance-title"
      title={t.title}
      className="@container border border-kerb-line bg-canvas-white lg:col-span-3"
    >
      <dl className="grid gap-3 @min-[30rem]:grid-cols-3">
        <MoneyBox locale={locale} icon={isNegative ? CircleAlert : Wallet} label={t.available} cents={available_cents} />
        <MoneyBox locale={locale} icon={Clock} label={t.pending} cents={pending_cents} />
        <MoneyBox locale={locale} icon={Landmark} label={t.paidOut} cents={paid_out_cents} />
      </dl>
      {isNegative && (
        <p className="flex items-start gap-2 text-[0.92rem] font-semibold text-error-brick">
          <CircleAlert className="mt-0.5 size-[18px] flex-none" aria-hidden="true" focusable="false" />
          {t.negative}
        </p>
      )}
      <dl className="flex-1 divide-y divide-kerb-line">
        <CountRow locale={locale} icon={Package} label={t.products} count={store.product_count} />
        <CountRow locale={locale} icon={ReceiptText} label={t.orders} count={store.order_count} />
        <CountRow
          locale={locale}
          icon={Mail}
          label={t.subscribers}
          hint={t.subscribersHint}
          count={store.subscriber_count}
        />
      </dl>
      <div className="flex flex-wrap items-center gap-2.5 border-t border-kerb-line pt-4">
        {store.ever_approved ? (
          <>
            <PillLink href={withScenario(routes.admin.orders(locale, { store: store.slug }), scenario)} className="min-h-11">
              {t.seeOrders}
            </PillLink>
            <PillLink href={withScenario(routes.admin.payouts(locale, { store: store.slug }), scenario)} className="min-h-11">
              {t.seePayouts}
            </PillLink>
          </>
        ) : (
          <p className="text-[0.88rem] text-dusk-ink">{t.notOpenYet}</p>
        )}
      </div>
    </AdminStorePanel>
  );
}

function MoneyBox({
  locale,
  icon: Icon,
  label,
  cents,
}: {
  locale: Locale;
  icon: LucideIcon;
  label: string;
  cents: number;
}) {
  const tone = cents < 0 ? "text-error-brick" : "text-night-ink";

  return (
    <div className="flex min-w-0 flex-col gap-1.5 rounded-xl bg-pavement p-3">
      <dt className="flex items-center gap-1.5 text-[0.84rem] font-semibold text-dusk-ink">
        <Icon className={`size-[18px] flex-none ${cents < 0 ? tone : ""}`} aria-hidden="true" focusable="false" />
        {label}
      </dt>
      <dd className={`tnum font-heading text-[1.15rem] leading-tight font-extrabold whitespace-nowrap ${tone}`}>
        <Money cents={cents} locale={locale} />
      </dd>
    </div>
  );
}

function CountRow({
  locale,
  icon: Icon,
  label,
  hint,
  count,
}: {
  locale: Locale;
  icon: LucideIcon;
  label: string;
  hint?: string;
  count: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <dt className="flex min-w-0 items-start gap-3">
        <Icon className="mt-0.5 size-[22px] flex-none" aria-hidden="true" focusable="false" />
        <span>
          <span className="block font-bold">{label}</span>
          {hint && <span className="block text-[0.84rem] text-dusk-ink">{hint}</span>}
        </span>
      </dt>
      <dd className="tnum font-heading text-[1.6rem] leading-none font-extrabold">{formatNumber(count, locale)}</dd>
    </div>
  );
}
