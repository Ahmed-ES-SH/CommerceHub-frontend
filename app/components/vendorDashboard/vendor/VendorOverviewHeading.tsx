import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { formatVendorDay } from "@/app/helpers/dashboard/formatVendorDates";
import type { VendorOverview } from "@/app/helpers/dashboard/getVendorOverview";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The title of the Overview (build notes 04): the name of the page, the day
  of the sample data and the one action of the page, "Add product". A store
  that was suspended cannot add one, so the button is off and says why; a
  store that was turned down gets the quiet button, because fixing the store
  comes first.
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
    <DashboardPageHeading
      className="max-sm:[&>div:last-child]:w-full"
      title={t.title}
      description={formatMessage(t.sampleDate, { date: formatVendorDay(today, locale) })}
      action={
        suspended ? (
          <div className="flex w-full flex-col items-start gap-2 sm:w-auto">
            <PillButton variant="line" disabled className="w-full sm:w-auto">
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
        )
      }
    />
  );
}
