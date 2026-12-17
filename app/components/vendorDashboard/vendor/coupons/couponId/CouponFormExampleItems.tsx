"use client";

import Image from "next/image";
import Money from "@/app/components/global/Money";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import type { CouponExampleItem } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The items of the example cart as compact 56px rows. */
export default function CouponFormExampleItems({
  locale,
  items,
}: {
  locale: Locale;
  items: CouponExampleItem[];
}) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3 rounded-xl bg-canvas-white p-3 text-night-ink">
          <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-[8px] bg-pavement-deep">
            {item.image ? (
              <Image
                src={item.image.url}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            ) : (
              <ProductIcon name={item.icon} className="size-7" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[0.9rem] leading-snug font-semibold">
              <span className="tnum">{formatNumber(item.qty, locale)} × </span>
              <bdi>{item.product_name}</bdi>
            </p>
            <p className="truncate text-[0.82rem] text-dusk-ink">
              <bdi>{item.variant_title}</bdi>
            </p>
          </div>
          <p className="tnum ms-auto shrink-0 text-[0.92rem] font-bold">
            <Money cents={item.line_total_cents} locale={locale} />
          </p>
        </li>
      ))}
    </ul>
  );
}
