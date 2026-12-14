import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { formatVendorDay } from "@/app/helpers/dashboard/formatVendorDates";
import type { VendorOverview } from "@/app/helpers/dashboard/getVendorOverview";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The title of the Overview (build notes 04): the name of the page, the day
  it is and the one action of the page, "Add product". A store that was
  suspended cannot add one, so the button is off and says why; a store that
  was turned down gets the quiet button, because fixing the store comes
  first.
*/
export default function VendorOverviewHeading({
  locale,
  store,
  today,
}: {
  locale: Locale;
  store: VendorOverview["store"];
  today: string;
}) {
  const t = getTranslations(locale, "vendorOverview").heading;
  const suspended = store.status === "suspended";
  const rejected = store.status === "rejected";

  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-headline text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">{formatVendorDay(today, locale)}</p>
      </div>
      {suspended ? (
        <div className="flex flex-col items-start gap-2">
          <PillButton variant="line" disabled>
            {t.addProduct}
          </PillButton>
          <p className="text-[0.9rem] text-dusk-ink">{t.suspendedNote}</p>
        </div>
      ) : (
        <PillLink
          href={routes.vendor.newProduct(locale)}
          variant={rejected ? "line" : "accent"}
          className="w-full sm:w-auto"
        >
          {t.addProduct}
        </PillLink>
      )}
    </div>
  );
}
