"use client";

import Image from "next/image";
import Link from "next/link";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import PillLink from "@/app/components/global/PillLink";
import ProductIcon from "@/app/components/global/ProductIcon";
import StatusBadge from "@/app/components/global/StatusBadge";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AccountOrdersSummary } from "@/app/lib/dashboard/accountTypes";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  "Your orders": how many orders and from how many stores, then the latest
  three as rows with their statuses and the way to My orders. With none,
  "No orders yet" and the way to the stores (build notes 17). The counts
  come from the server part.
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
      <div className="flex flex-col gap-2">
        <h2 id="account-orders-heading" className="font-heading text-[1.5rem] leading-tight font-extrabold">
          {t.title}
        </h2>
        <p className="m-0 text-[1.02rem] text-ink-haze">{line}</p>
      </div>
      <ul className="-my-2 flex flex-col divide-y divide-ink-rule">
        {orders.recent.map((order) => (
          <li key={order.id}>
            <Link
              href={routes.myOrder(locale, order.number)}
              className="group flex min-h-11 items-center gap-3 rounded-lg py-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marigold"
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-canvas-white">
                {order.image ? (
                  <Image
                    src={order.image.url}
                    alt={order.image.alt}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  <span className="grid size-full place-items-center">
                    <ProductIcon name={order.icon} className="size-7 text-night-ink" />
                  </span>
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="tnum font-semibold text-canvas-white group-hover:underline">
                  <bdi dir="ltr">{order.number}</bdi>
                </span>
                <span>
                  {order.status === "confirmed" ? (
                    <StatusBadge kind="delivery" status={order.fulfillment_status} />
                  ) : (
                    <StatusBadge kind="order" status={order.status} />
                  )}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <PillLink href={routes.myOrders(locale)} variant="line" className={cn(accountPillOnNight, "w-full")}>
        {t.see}
      </PillLink>
    </AccountPanel>
  );
}
