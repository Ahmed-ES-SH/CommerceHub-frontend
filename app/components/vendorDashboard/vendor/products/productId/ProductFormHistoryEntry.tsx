"use client";

import LocalTime from "@/app/components/global/LocalTime";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorStockMovement } from "@/app/lib/dashboard/vendorTypes";

/* One change of the units in the shop: when, why, by how many and what was left. */
export default function ProductFormHistoryEntry({
  movement,
  option,
}: {
  movement: VendorStockMovement;
  /** The option it was, or null for a product without options. */
  option: string | null;
}) {
  const t = useTranslation("productForm.history");
  const locale = useLocale();
  const { created_at, type, on_hand_delta, on_hand_after, note } = movement;
  const change = new Intl.NumberFormat(locale, {
    numberingSystem: "latn",
    signDisplay: "exceptZero",
  }).format(on_hand_delta);

  return (
    <li className="flex flex-col gap-1">
      <p className="m-0 text-[0.9rem] text-dusk-ink">
        <LocalTime iso={created_at} locale={locale} kind="dateTime" />
      </p>
      <p className="tnum m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-bold">{t.kinds[type]}</span>
        <bdi dir="ltr" className="font-bold">
          {change}
        </bdi>
        <span>{formatMessage(t.after, { count: formatNumber(on_hand_after, locale) })}</span>
      </p>
      {option && (
        <p className="m-0 text-[0.95rem] [overflow-wrap:anywhere]">
          <bdi>{option}</bdi>
        </p>
      )}
      {note && (
        <p dir="auto" className="m-0 text-[0.95rem] [overflow-wrap:anywhere] text-dusk-ink">
          {note}
        </p>
      )}
    </li>
  );
}
