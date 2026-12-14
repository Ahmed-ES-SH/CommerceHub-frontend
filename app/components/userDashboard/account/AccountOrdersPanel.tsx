"use client";

import AccountOrdersPhotos from "@/app/components/userDashboard/account/AccountOrdersPhotos";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import PillLink from "@/app/components/global/PillLink";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AccountOrdersSummary } from "@/app/lib/dashboard/accountTypes";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  "Your orders": how many orders and from how many stores, the latest
  photos, and the way to My orders. With none, "No orders yet" and the way
  to the stores (build notes 17). The counts come from the server part.
*/
export default function AccountOrdersPanel({ orders }: { orders: AccountOrdersSummary }) {
  const t = useTranslation("account.orders");
  const locale = useLocale();

  if (orders.orderCount === 0) {
    return (
      <AccountPanel headingId="account-orders-heading" tone="night">
        <h2 id="account-orders-heading" className="font-heading text-[1.9rem] leading-tight font-extrabold">
          {t.empty.title}
        </h2>
        <p className="m-0 text-ink-haze">{t.empty.body}</p>
        <PillLink
          href={routes.stores(locale)}
          variant="line"
          className={cn(accountPillOnNight, "self-start")}
        >
          {t.empty.findStore}
        </PillLink>
      </AccountPanel>
    );
  }

  const line = formatMessage(t.line, {
    orders: formatPlural(t.word, orders.orderCount, locale),
    stores: formatPlural(t.stores, orders.storeCount, locale),
  });

  return (
    <AccountPanel headingId="account-orders-heading" tone="night">
      <div className="flex flex-col gap-3">
        <h2 id="account-orders-heading" className="font-heading text-[1.5rem] leading-tight font-extrabold">
          {t.title}
        </h2>
        <p className="m-0 flex flex-wrap items-baseline gap-x-3">
          <span className="tnum font-heading text-[4rem] leading-none font-extrabold">
            {formatNumber(orders.orderCount, locale)}
          </span>
          <span className="text-[1.05rem] text-ink-haze">{line}</span>
        </p>
      </div>
      <AccountOrdersPhotos photos={orders.photos} />
      <PillLink href={routes.myOrders(locale)} variant="line" className={cn(accountPillOnNight, "w-full")}>
        {t.see}
      </PillLink>
    </AccountPanel>
  );
}
