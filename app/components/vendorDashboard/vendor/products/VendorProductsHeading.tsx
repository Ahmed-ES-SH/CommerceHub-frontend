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
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-headline text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
      </div>
      {suspended ? (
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
          className="w-full sm:w-auto"
        >
          {t.addProduct}
        </PillLink>
      )}
    </div>
  );
}
