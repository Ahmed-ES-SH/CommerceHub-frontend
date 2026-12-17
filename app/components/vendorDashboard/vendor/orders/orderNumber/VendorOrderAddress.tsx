"use client";

import { Copy } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { addressLines } from "@/app/helpers/dashboard/vendorOrderAddress";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ShippingAddress } from "@/app/lib/global/orderTypes";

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
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <h2 id="order-address-heading" className="text-[1.25rem] font-bold text-night-ink">
        {t.title}
      </h2>
      <address className="flex flex-col gap-0.5 text-[1rem] leading-relaxed text-night-ink not-italic">
        {lines.map((line, index) => (
          <bdi key={`${index}:${line}`} dir="auto" className={index === 0 ? "block text-start font-bold" : "block text-start"}>
            {line}
          </bdi>
        ))}
      </address>
      <PillButton variant="line" className="min-h-11 self-start" onClick={copy}>
        <Copy aria-hidden="true" className="size-4" />
        {t.copy}
      </PillButton>
    </section>
  );
}
