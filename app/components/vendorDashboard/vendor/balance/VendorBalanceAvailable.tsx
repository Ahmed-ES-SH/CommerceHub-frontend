import { Wallet } from "lucide-react";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceOwedRefunds from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceOwedRefunds";
import VendorBalanceSentence from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSentence";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  What is ready to be paid out (build notes 9). Below zero the panel turns
  white with a brick outline and says "You owe CommerceHub": the number is
  the debt as a positive amount, and the signed balance sits under it.
*/
export default function VendorBalanceAvailable({
  locale,
  availableCents,
  owed,
}: {
  locale: Locale;
  availableCents: number;
  owed: VendorLedgerEntry[];
}) {
  const t = getTranslations(locale, "vendorBalance");
  const owing = availableCents < 0;

  return (
    <section
      aria-labelledby="balance-available"
      className={cn(
        "flex flex-col justify-between gap-6 rounded-2xl p-6",
        owing ? "border-2 border-error-brick bg-canvas-white" : "bg-night-ink text-canvas-white",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="balance-available"
          className={cn(
            "text-[1.35rem] font-bold",
            owing ? "text-night-ink" : "text-canvas-white",
          )}
        >
          {owing ? t.owe.title : t.available.title}
        </h2>
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-ink-raised text-marigold"
        >
          <Wallet className="size-6" />
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <VendorBalanceAmount
          cents={owing ? -availableCents : availableCents}
          locale={locale}
          className={cn(
            "tnum font-heading text-[2.6rem] leading-none font-extrabold sm:text-[3.4rem]",
            owing ? "text-error-brick" : "text-canvas-white",
          )}
        />
        {owing ? (
          <>
            <p className="tnum text-[1rem] font-semibold text-night-ink">
              <VendorBalanceSentence template={t.owe.available} cents={availableCents} locale={locale} />
            </p>
            <p className="text-[0.95rem] text-dusk-ink">{t.owe.text}</p>
          </>
        ) : (
          <p className="text-[1rem] text-ink-haze">{t.available.readyToPayOut}</p>
        )}
      </div>

      {owing && <VendorBalanceOwedRefunds locale={locale} refunds={owed} />}
    </section>
  );
}
