import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The title of the store page builder (build notes 19) and its two links: the
  store theme, and the live page when shoppers can see it.
*/
export default function LandingPageHeading({
  locale,
  slug,
  published,
  storeOpen,
}: {
  locale: Locale;
  slug: string;
  /** Whether the page was published at least once. */
  published: boolean;
  /** Whether shoppers can visit the store; one that waits for approval cannot. */
  storeOpen: boolean;
}) {
  const t = getTranslations(locale, "landingPage").heading;

  return (
    <DashboardPageHeading
      title={t.title}
      description={t.subtitle}
      action={
        <>
          <PillLink href={routes.vendor.theme(locale)} variant="line" className="min-h-11">
            {t.theme}
          </PillLink>
          {published && storeOpen && (
            <PillLink href={routes.store(locale, slug)} variant="line" className="min-h-11">
              {t.live}
            </PillLink>
          )}
        </>
      }
    />
  );
}
