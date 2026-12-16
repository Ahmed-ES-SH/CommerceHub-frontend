"use client";

import LocalTime from "@/app/components/global/LocalTime";
import { addressLines } from "@/app/helpers/dashboard/vendorOrderAddress";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  Gives the seller a paper list to pack against (build notes 7): print-only,
  with no prices or photos, so it can travel with the parcel.
*/
export default function VendorOrderPackingSlip({
  locale,
  order,
  storeName,
}: {
  locale: Locale;
  order: VendorOrder;
  storeName: string;
}) {
  const t = useTranslation("vendorOrders.details.slip");
  const address = order.shipping_address;
  const lines = addressLines(address, locale);
  if (address.phone) lines.push(address.phone);

  return (
    <section className="hidden bg-canvas-white p-8 text-night-ink print:block">
      <div className="flex items-start justify-between gap-6 border-b-2 border-night-ink pb-4">
        <div>
          <p className="text-[1.25rem] font-bold"><bdi>{storeName}</bdi></p>
          <h1 className="mt-1 text-[2rem] font-bold">{t.title}</h1>
        </div>
        <div className="text-end">
          <p className="font-semibold">
            {richMessage(t.order, { number: <bdi dir="ltr" className="tnum">{order.number}</bdi> })}
          </p>
          <p className="mt-1 text-sm text-dusk-ink">
            {richMessage(t.placed, {
              date: <LocalTime iso={order.placed_at} locale={locale} kind="date" />,
            })}
          </p>
        </div>
      </div>
      <div className="mt-6">
        <h2 className="text-[1rem] font-bold">{t.shipTo}</h2>
        <address className="mt-2 flex flex-col gap-0.5 text-[1rem] not-italic">
          {lines.map((line, index) => (
            <bdi key={`${index}:${line}`} dir="auto" className={index === 0 ? "block text-start font-bold" : "block text-start"}>
              {line}
            </bdi>
          ))}
        </address>
      </div>
      <table className="mt-8 w-full border-collapse text-start">
        <thead>
          <tr className="border-b-2 border-night-ink">
            <th scope="col" className="py-2 pe-3 text-start text-sm font-bold">{t.quantity}</th>
            <th scope="col" className="py-2 pe-3 text-start text-sm font-bold">{t.item}</th>
            <th scope="col" className="py-2 text-start text-sm font-bold">{t.sku}</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.id} className="border-b border-kerb-line">
              <td className="tnum py-3 pe-3 align-top text-start font-semibold">{formatNumber(item.qty, locale)}</td>
              <td className="py-3 pe-3 align-top text-start">
                <p className="font-semibold"><bdi>{item.product_name}</bdi></p>
                <p className="text-sm text-dusk-ink"><bdi>{item.variant_title}</bdi></p>
              </td>
              <td className="py-3 align-top text-start"><bdi dir="ltr" className="tnum">{item.sku}</bdi></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
