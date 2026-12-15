"use client";

import Image from "next/image";
import Money from "@/app/components/global/Money";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponExampleItem } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The items of the example cart with their photos, two in a row. */
export default function CouponFormExampleItems({
  locale,
  items,
}: {
  locale: Locale;
  items: CouponExampleItem[];
}) {
  const t = useTranslation("couponForm.example");

  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 max-sm:gap-3">
      {items.map((item) => (
        <li key={item.id} className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-canvas-white text-night-ink">
          <div className="relative grid h-44 place-items-center bg-pavement-deep max-sm:h-28">
            {item.image ? (
              <Image
                src={item.image.url}
                alt={item.image.alt_text || item.product_name}
                fill
                sizes="(min-width: 1280px) 320px, 50vw"
                className="object-cover"
              />
            ) : (
              <ProductIcon name={item.icon} className="size-16" />
            )}
          </div>
          <div className="flex flex-1 flex-wrap items-start justify-between gap-x-3 gap-y-1 px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="text-[0.9rem] font-semibold">
                {richMessage(t.item, {
                  count: formatNumber(item.qty, locale),
                  name: <bdi>{item.product_name}</bdi>,
                })}
              </p>
              <p className="text-[0.85rem] text-dusk-ink">
                <bdi>{item.variant_title}</bdi>
              </p>
            </div>
            <p className="tnum text-[0.95rem] font-bold">
              <Money cents={item.line_total_cents} locale={locale} />
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
