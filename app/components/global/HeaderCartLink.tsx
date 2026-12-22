"use client";

import Link from "next/link";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useShopperCart } from "@/app/hooks/global/useShopperCart";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

// The header cart link with its marigold count, which bumps on every add.
export default function HeaderCartLink() {
  const locale = useLocale();
  const header = useTranslation("common.header");
  const items = useTranslation("common.cart.items");
  const { count, lastAdd } = useShopperCart();
  const bumpKey = lastAdd?.seq ?? 0;
  const label =
    count > 0
      ? formatMessage(header.cartLabel, { items: formatPlural(items, count, locale) })
      : header.cartLabelEmpty;

  return (
    <Link
      href={routes.cart(locale)}
      aria-label={label}
      className="inline-flex min-h-11 items-center gap-2 no-underline"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-[22px] fill-none stroke-current"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M5 8h14l-1.3 12H6.3z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      <span className="max-md:hidden">{header.cart}</span>
      <span
        key={bumpKey}
        className={cn(
          "tnum inline-grid h-6 min-w-6 place-items-center rounded-full bg-marigold px-[7px] text-[0.8rem] font-bold text-night-ink",
          bumpKey > 0 && "animate-count-bump",
        )}
      >
        {formatNumber(count, locale)}
      </span>
    </Link>
  );
}
