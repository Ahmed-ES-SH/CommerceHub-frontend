"use client";

import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the shop holds right now (build notes 5): in stock, reserved and
  available. Reserved units are held for orders waiting for payment, so
  they are not for sale and cannot be removed.
*/
export default function VendorStockNumbers({
  locale,
  option,
}: {
  locale: Locale;
  option: VendorStockOption;
}) {
  const t = useTranslation("vendorProducts.adjust");
  const boxes = [
    { key: "inStock", value: option.on_hand },
    { key: "reserved", value: option.reserved },
    { key: "available", value: option.available },
  ] as const;

  return (
    <div className="flex flex-col gap-2">
      <dl className="grid grid-cols-3 gap-3">
        {boxes.map(({ key, value }) => (
          <div key={key} className="flex flex-col gap-1 rounded-xl bg-pavement p-3 text-center sm:p-4">
            <dt className="text-[0.85rem] font-semibold text-dusk-ink">{t[key]}</dt>
            <dd className="tnum font-heading text-[2rem] leading-none font-extrabold text-night-ink">
              {formatNumber(value, locale)}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-[0.85rem] text-dusk-ink">{t.reservedNote}</p>
    </div>
  );
}
