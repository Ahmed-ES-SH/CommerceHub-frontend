"use client";

import { Copy, MapPin } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { countryName } from "@/app/helpers/global/countryName";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShippingAddress } from "@/app/lib/global/orderTypes";

/** The address as lines of text: the shopper's name, the street, the city and the country. */
function addressLines(address: ShippingAddress, locale: Locale): string[] {
  const place = [address.city, address.state, address.postal_code].filter(Boolean).join(" ");
  return [address.recipient_name, address.line1, address.line2, place, countryName(address.country, locale)].filter(
    (line): line is string => Boolean(line),
  );
}

/*
  Where the order goes (build notes 7), with one button that copies the
  address for a shipping label. The address keeps its own script, so every
  line is isolated from the page's direction.
*/
export default function VendorOrderAddress({ address }: { address: ShippingAddress }) {
  const t = useTranslation("vendorOrders.details.address");
  const toast = useToast();
  const locale = useLocale();
  const lines = addressLines(address, locale);

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      toast.showToast(t.copied, null);
    } catch {
      toast.showToast(t.copyFailed, null);
    }
  }

  return (
    <section
      aria-labelledby="order-address-heading"
      className="flex flex-col justify-between gap-6 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <h2 id="order-address-heading" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
            {t.title}
          </h2>
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-pavement text-night-ink">
            <MapPin className="size-5" />
          </span>
        </div>
        <address className="flex flex-col gap-0.5 text-[1.1rem] leading-relaxed text-night-ink not-italic">
          {lines.map((line, index) => (
            <bdi key={`${index}:${line}`} dir="auto" className={index === 0 ? "block font-bold" : "block"}>
              {line}
            </bdi>
          ))}
        </address>
      </div>
      <PillButton variant="line" className="min-h-11 w-full gap-2" onClick={copy}>
        <Copy aria-hidden="true" className="me-2 inline size-4" />
        {t.copy}
      </PillButton>
    </section>
  );
}
