import PillLink from "@/app/components/website/shared/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";

/*
  No store at this slug. Platform layer only (there is no store to color
  it): a headline, what probably happened, and the way back to the street.
  The empty-state outline is the 2px dashed Kerb Line (DESIGN.md, Cards).
*/
export default function StoreNotFound({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "storefront").notFound;
  return (
    <main id="main" className="flex-1 pt-20 pb-28 max-sm:pt-12 max-sm:pb-21">
      <div className="site-wrap">
        <div className="rounded-[14px] border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
          <h1 className="text-headline max-w-[18ch]">{t.title}</h1>
          <p className="mt-4 mb-7 max-w-[54ch] text-dusk-ink">{t.body}</p>
          <div className="flex flex-wrap gap-3">
            <PillLink variant="accent" href={routes.home(locale)}>
              {t.home}
            </PillLink>
            <PillLink href={routes.stores(locale)}>{t.stores}</PillLink>
          </div>
        </div>
      </div>
    </main>
  );
}
