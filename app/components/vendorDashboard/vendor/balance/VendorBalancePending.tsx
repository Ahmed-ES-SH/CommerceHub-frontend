import { Clock } from "lucide-react";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceHoldBar from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceHoldBar";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { HoldPart } from "@/app/helpers/dashboard/vendorBalanceView";
import type { Locale } from "@/app/lib/global/locales";

/*
  The money still on hold (build notes 9) and the days it comes off the hold.
  With nothing on hold the panel says so and shows no bar.
*/
export default function VendorBalancePending({
  locale,
  pendingCents,
  hasHold,
  parts,
}: {
  locale: Locale;
  pendingCents: number;
  hasHold: boolean;
  parts: HoldPart[];
}) {
  const t = getTranslations(locale, "vendorBalance").pending;

  return (
    <section
      aria-labelledby="balance-pending"
      className="flex flex-col justify-between gap-6 rounded-2xl bg-awning-mist p-6 text-night-ink"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="balance-pending" className="text-[1.35rem] font-bold">
          {t.title}
        </h2>
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-canvas-white"
        >
          <Clock className="size-6" />
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <VendorBalanceAmount
          cents={pendingCents}
          locale={locale}
          className="tnum font-heading text-[2.2rem] leading-none font-extrabold sm:text-[2.8rem]"
        />
        <p className="text-[0.95rem] text-dusk-ink">{hasHold ? t.hold : t.nothing}</p>
      </div>

      {hasHold && parts.length > 0 && <VendorBalanceHoldBar locale={locale} parts={parts} />}
    </section>
  );
}
