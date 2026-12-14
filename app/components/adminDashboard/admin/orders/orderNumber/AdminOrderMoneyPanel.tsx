import type { ReactNode } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import type { AdminMoneyState, AdminOrderMoney } from "@/app/helpers/dashboard/adminOrderView";
import { firstName } from "@/app/helpers/dashboard/firstName";
import { possessive } from "@/app/helpers/global/possessive";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Who has the money of this order (build notes 12). The panel only shows:
  which case it is comes from adminOrderMoney(), and every amount from the
  server. Without a payment there is one sentence and no amounts.
*/
export default function AdminOrderMoneyPanel({
  locale,
  order,
  money,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  money: AdminOrderMoney;
}) {
  const t = useTranslation("adminOrderDetails.money");
  const hasAmounts = money.state === "share" || money.customerCents !== null;

  return (
    <section
      aria-labelledby="order-money-title"
      className="flex min-w-0 flex-col gap-5 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4"
    >
      <h2 id="order-money-title" className="text-headline">{t.title}</h2>
      {money.state === "share" ? (
        <SplitBar shareCents={order.vendor_share_cents} feeCents={order.platform_fee_cents} />
      ) : (
        <CustomerMoney
          locale={locale}
          customerName={order.customer_name}
          state={money.state}
          cents={money.customerCents}
        />
      )}
      {hasAmounts && <ShareAndFee locale={locale} order={order} money={money} />}
      {money.returnedCents !== null && (
        <dl className="mt-auto border-t-2 border-night-ink pt-3">
          <MoneyLine
            label={richMessage(t.returnedSoFar, { customer: <bdi>{firstName(order.customer_name)}</bdi> })}
          >
            <Money cents={money.returnedCents} locale={locale} className="text-[1.4rem] leading-none" />
          </MoneyLine>
        </dl>
      )}
    </section>
  );
}

/* The seller's part and the platform's part of the total, as wide as their amounts. The lines below say it in words. */
function SplitBar({ shareCents, feeCents }: { shareCents: number; feeCents: number }) {
  return (
    <div aria-hidden="true" className="flex h-4 gap-1 overflow-hidden rounded-full">
      <span className="bg-night-ink" style={{ flexGrow: shareCents }} />
      <span className="min-w-2 bg-marigold" style={{ flexGrow: feeCents }} />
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
  const t = useTranslation("adminOrderDetails.money");

  return (
    <div className="flex flex-col gap-2">
      {cents !== null && (
        <p className="tnum font-heading text-[2.4rem] leading-none font-extrabold">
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
  order,
  money,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  money: AdminOrderMoney;
}) {
  const t = useTranslation("adminOrderDetails.money");
  const store = <bdi>{possessive(order.store_name, locale)}</bdi>;
  const takenBackOn = money.takenBackAt && <LocalTime iso={money.takenBackAt} locale={locale} kind="date" />;

  return (
    <dl className="flex flex-col gap-3">
      <MoneyLine
        label={
          <>
            {takenBackOn ? richMessage(t.shareTakenBack, { store, date: takenBackOn }) : richMessage(t.share, { store })}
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
        <Money cents={order.vendor_share_cents} locale={locale} />
      </MoneyLine>
      <MoneyLine label={takenBackOn ? richMessage(t.feeGivenBack, { date: takenBackOn }) : t.fee}>
        <Money cents={order.platform_fee_cents} locale={locale} />
      </MoneyLine>
    </dl>
  );
}

function MoneyLine({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[0.98rem]">
      <dt className="min-w-0">{label}</dt>
      <dd className="tnum flex-none font-bold">{children}</dd>
    </div>
  );
}
