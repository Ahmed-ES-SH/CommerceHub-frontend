"use client";

import Image from "next/image";
import Link from "next/link";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import PillLink from "@/app/components/global/PillLink";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AccountOrdersSummary } from "@/app/lib/dashboard/accountTypes";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  "Your orders": how many orders and from how many stores, then photos from
  the latest orders (up to six) and the way to My orders. With none, "No
  orders yet" and the way to the stores (build notes 17).
*/
export default function AccountOrdersPanel({ orders }: { orders: AccountOrdersSummary }) {
  const t = useTranslation("account.orders");
  const locale = useLocale();

  if (orders.orderCount === 0) {
    return (
      <AccountPanel headingId="account-orders-heading" tone="night">
        <div className="flex flex-col gap-2">
          <h2 id="account-orders-heading" className="font-heading text-[1.9rem] leading-tight font-extrabold">
            {t.empty.title}
          </h2>
          <p className="m-0 text-ink-haze">{t.empty.body}</p>
        </div>
        <PillLink
          href={routes.stores(locale)}
          variant="line"
          className={cn(accountPillOnNight, "mt-auto self-start")}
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
  const twoColumns = orders.recent.length <= 4;
  const photoSizes = twoColumns
    ? "(min-width: 1080px) 162px, 45vw"
    : "(min-width: 1080px) 105px, 30vw";

  return (
    <AccountPanel headingId="account-orders-heading" tone="night">
      <div className="flex flex-col gap-2">
        <h2 id="account-orders-heading" className="font-heading text-[1.5rem] leading-tight font-extrabold">
          {t.title}
        </h2>
        <p className="m-0 text-[1.02rem] text-ink-haze">{line}</p>
      </div>
      <ul className={cn("grid gap-2.5", twoColumns ? "grid-cols-2" : "grid-cols-3")}>
        {orders.recent.map((order) => (
          <li key={order.id}>
            <Link
              href={routes.myOrder(locale, order.number)}
              aria-label={formatMessage(t.viewOrder, { number: isolate(order.number) })}
              className="relative block aspect-square overflow-hidden rounded-xl bg-pavement focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marigold"
            >
              {order.image ? (
                <Image
                  src={order.image.url}
                  alt={order.image.alt}
                  fill
                  sizes={photoSizes}
                  className="object-cover"
                />
              ) : (
                <span className="grid size-full place-items-center">
                  <ProductIcon name={order.icon} className="size-2/5 text-night-ink" />
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <PillLink
        href={routes.myOrders(locale)}
        variant="line"
        className={cn(accountPillOnNight, "mt-auto w-full")}
      >
        {t.see}
      </PillLink>
    </AccountPanel>
  );
}
