import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceReleaseDays from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceReleaseDays";
import type { ReleaseDay } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The money still on hold as its own panel (build notes 9), used under the
  "You owe" panel. With nothing on hold it says so and shows no release days.
*/
export default function VendorBalancePending({
  locale,
  pendingCents,
  hasHold,
  days,
}: {
  locale: Locale;
  pendingCents: number;
  hasHold: boolean;
  days: ReleaseDay[];
}) {
  const t = getTranslations(locale, "vendorBalance").pending;

  return (
    <section
      aria-labelledby="balance-pending"
      className="flex flex-col gap-2 rounded-2xl border border-kerb-line bg-canvas-white p-5 text-night-ink"
    >
      <h2 id="balance-pending" className="text-[1.1rem] font-bold">
        {t.title}
      </h2>
      <VendorBalanceAmount
        cents={pendingCents}
        locale={locale}
        className="tnum font-heading text-[1.8rem] leading-none font-extrabold"
      />
      <p className="text-sm text-dusk-ink">{hasHold ? t.hold : t.nothing}</p>
      {hasHold && days.length > 0 && <VendorBalanceReleaseDays locale={locale} days={days} />}
    </section>
  );
}
