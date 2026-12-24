import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceOwedRefunds from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceOwedRefunds";
import VendorBalanceSentence from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSentence";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOwedRefund } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What is ready to be paid out when the balance is below zero (build notes 9):
  the panel turns white with a brick outline and says "You owe CommerceHub",
  the number is the debt as a positive amount, and the signed balance sits
  under it. It stands alone at full width, with Pending below.
*/
export default function VendorBalanceOwed({
  locale,
  availableCents,
  owed,
}: {
  locale: Locale;
  availableCents: number;
  owed: VendorOwedRefund[];
}) {
  const t = getTranslations(locale, "vendorBalance");

  return (
    <section
      aria-labelledby="balance-available"
      className="flex flex-col gap-4 rounded-2xl border-2 border-error-brick bg-canvas-white p-5"
    >
      <h2 id="balance-available" className="text-[1.35rem] font-bold text-night-ink">
        {t.owe.title}
      </h2>
      <div className="flex flex-col gap-1.5">
        <VendorBalanceAmount
          cents={-availableCents}
          locale={locale}
          className="tnum font-heading text-[clamp(1.75rem,8vw,2.2rem)] leading-none font-extrabold text-error-brick"
        />
        <p className="tnum text-[1rem] font-semibold text-night-ink">
          <VendorBalanceSentence template={t.owe.available} cents={availableCents} locale={locale} />
        </p>
        <p className="text-sm text-dusk-ink">{t.owe.text}</p>
      </div>
      <VendorBalanceOwedRefunds locale={locale} refunds={owed} />
    </section>
  );
}
