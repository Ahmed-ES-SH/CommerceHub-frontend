import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceReleaseDays from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceReleaseDays";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { ReleaseDay } from "@/app/helpers/dashboard/vendorBalanceView";
import type { Locale } from "@/app/lib/global/locales";

/*
  The two figures in one strip (build notes 9): Available on Night Ink and
  Pending on white, each with its amount directly under the label. From md the
  hold sentence and release days sit inside the white Pending part; on phones
  they share a full-width line under the two halves, so neither wraps in a
  half-width cell. Only one copy is ever displayed. Amounts are never cut: on
  phones a half too narrow for its amount takes a line of its own, and from md
  the Available column grows to fit.
*/
export default function VendorBalanceMoneyStrip({
  locale,
  availableCents,
  pendingCents,
  hasHold,
  days,
}: {
  locale: Locale;
  availableCents: number;
  pendingCents: number;
  hasHold: boolean;
  days: ReleaseDay[];
}) {
  const t = getTranslations(locale, "vendorBalance");
  const hold = hasHold ? t.pending.hold : t.pending.nothing;

  return (
    <section
      aria-label={t.heading.title}
      className="overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white"
    >
      <div className="flex flex-wrap md:grid md:grid-cols-[minmax(min-content,1fr)_minmax(0,2fr)]">
        <div className="flex grow basis-1/2 flex-col gap-1 bg-night-ink p-4 text-canvas-white">
          <h2 className="text-[1.1rem] font-bold">{t.available.title}</h2>
          <VendorBalanceAmount
            cents={availableCents}
            locale={locale}
            className="tnum self-start font-heading text-[1.5rem] leading-none font-extrabold md:text-[2.2rem]"
          />
          <p className="text-sm text-ink-haze max-md:hidden">{t.available.readyToPayOut}</p>
        </div>
        <div className="flex grow basis-1/2 flex-col gap-1 p-4 text-night-ink">
          <h2 className="text-[1.1rem] font-bold">{t.pending.title}</h2>
          <VendorBalanceAmount
            cents={pendingCents}
            locale={locale}
            className="tnum self-start font-heading text-[1.5rem] leading-none font-extrabold md:text-[1.8rem]"
          />
          <div className="hidden flex-col gap-2 md:flex">
            <p className="text-sm text-dusk-ink">{hold}</p>
            {hasHold && days.length > 0 && <VendorBalanceReleaseDays locale={locale} days={days} />}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-kerb-line px-4 py-3 text-night-ink md:hidden">
        <p className="text-sm text-dusk-ink">{hold}</p>
        {hasHold && days.length > 0 && <VendorBalanceReleaseDays locale={locale} days={days} />}
      </div>
    </section>
  );
}
