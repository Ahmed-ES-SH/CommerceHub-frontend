import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The title of the page and its one action, "Add product" (build notes 5).
  A suspended store cannot add one, so the button is off and the reason
  stands beside it. With no products yet the empty panel carries the
  marigold button, so this one is outlined.
*/
export default function VendorProductsHeading({
  locale,
  suspended,
  noProducts,
}: {
  locale: Locale;
  suspended: boolean;
  noProducts: boolean;
}) {
  const t = getTranslations(locale, "vendorProducts").heading;

  return (
    <DashboardPageHeading
      title={t.title}
      description={t.subtitle}
      action={
        suspended ? (
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <PillButton variant="line" disabled>
              {t.addProduct}
            </PillButton>
            <p className="text-[0.9rem] text-dusk-ink">{t.suspendedNote}</p>
          </div>
        ) : (
          <PillLink
            href={routes.vendor.newProduct(locale)}
            variant={noProducts ? "line" : "accent"}
          >
            {t.addProduct}
          </PillLink>
        )
      }
    />
  );
}
