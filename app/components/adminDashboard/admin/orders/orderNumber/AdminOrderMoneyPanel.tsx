import type { ReactNode } from "react";
import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import type { AdminMoneyState, AdminOrderMoney } from "@/app/helpers/dashboard/adminOrderView";
import { firstName } from "@/app/helpers/dashboard/firstName";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { possessive } from "@/app/helpers/global/possessive";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminOrder } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/* Who has the money of this order. Every amount comes from the server; the state chooses the sentence. */
export default function AdminOrderMoneyPanel({
  locale,
  order,
  money,
}: {
  locale: Locale;
  order: AdminOrder;
  money: AdminOrderMoney;
}) {
  const t = getTranslations(locale, "adminOrderDetails").money;
  const customerName = order.customer.name;
  const hasAmounts = money.state === "share" || money.customerCents !== null;

  return (
    <AdminOrderPanel id="order-money-title" title={t.title}>
      {money.state === "share" ? (
        <SplitBar shareCents={money.shareCents} feeCents={money.feeCents} />
      ) : (
        <CustomerMoney
          locale={locale}
          customerName={customerName}
          state={money.state}
          cents={money.customerCents}
        />
      )}
      {hasAmounts && <ShareAndFee locale={locale} storeName={order.store.name} money={money} />}
      {money.returnedCents !== null && (
        <dl className="mt-auto border-t-2 border-night-ink pt-3">
          <MoneyLine
            label={richMessage(t.returnedSoFar, { customer: <bdi>{firstName(customerName)}</bdi> })}
          >
            <Money cents={money.returnedCents} locale={locale} className="text-[1.3rem] leading-none" />
          </MoneyLine>
        </dl>
      )}
    </AdminOrderPanel>
  );
}

/* The seller's part and the platform's part of the total, keyed to the rows beneath it. */
function SplitBar({ shareCents, feeCents }: { shareCents: number; feeCents: number }) {
  return (
    <div aria-hidden="true" className="flex h-4 gap-1 overflow-hidden rounded-full">
      <span className="bg-night-ink" style={{ flexGrow: shareCents }} />
      <span className="min-w-2 bg-awning-cobalt" style={{ flexGrow: feeCents }} />
    </div>
  );
}

function CustomerMoney({
  locale,
  customerName,
  state,
  cents,
}: {
  locale: Locale;
  customerName: string;
  state: Exclude<AdminMoneyState, "share">;
  cents: number | null;
}) {
  const t = getTranslations(locale, "adminOrderDetails").money;

  return (
    <div className="flex flex-col gap-2">
      {cents !== null && (
        <p className="tnum font-heading text-[1.8rem] leading-none font-extrabold">
          <Money cents={cents} locale={locale} />
        </p>
      )}
      <p className="font-semibold">
        {richMessage(t[state], { customer: <bdi>{customerName}</bdi> })}
      </p>
    </div>
  );
}

function ShareAndFee({
  locale,
  storeName,
  money,
}: {
  locale: Locale;
  storeName: string;
  money: AdminOrderMoney;
}) {
  const t = getTranslations(locale, "adminOrderDetails").money;
  const store = <bdi>{possessive(storeName, locale)}</bdi>;
  const takenBackOn = money.takenBack && <LocalTime iso={money.takenBack.at} locale={locale} kind="date" />;

  return (
    <dl className="flex flex-col gap-3">
      <MoneyLine
        swatch="share"
        label={
          <>
            {money.takenBack
              ? richMessage(t.shareTakenBack, {
                  store,
                  amount: <Money cents={money.takenBack.cents} locale={locale} className="tnum" />,
                  date: takenBackOn,
                })
              : richMessage(t.share, { store })}
            {money.share && (
              <span className="block text-[0.9rem] text-dusk-ink">
                {richMessage(money.share.onHold ? t.onHold : t.available, {
                  date: <LocalTime iso={money.share.at} locale={locale} kind="date" />,
                })}
              </span>
            )}
          </>
        }
      >
        <Money cents={money.shareCents} locale={locale} />
      </MoneyLine>
      <MoneyLine swatch="fee" label={takenBackOn ? richMessage(t.feeGivenBack, { date: takenBackOn }) : t.fee}>
        <Money cents={money.feeCents} locale={locale} />
      </MoneyLine>
    </dl>
  );
}

function MoneyLine({
  label,
  swatch,
  children,
}: {
  label: ReactNode;
  swatch?: "share" | "fee";
  children: ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[0.96rem]">
      <dt className="flex min-w-0 items-start gap-2">
        {swatch && (
          <span
            aria-hidden="true"
            className={cn(
              "mt-1.5 inline-block size-2.5 flex-none rounded-full",
              swatch === "share" ? "bg-night-ink" : "bg-awning-cobalt",
            )}
          />
        )}
        <span className="min-w-0">{label}</span>
      </dt>
      <dd className="tnum flex-none font-bold">{children}</dd>
    </div>
  );
}
