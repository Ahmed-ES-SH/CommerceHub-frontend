import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The title of Store settings (build notes 8) and, while the store is open,
  the way to see it as shoppers do. The store's name is the seller's own
  text, so it keeps its own direction inside the sentence.
*/
export default function VendorSettingsHeading({
  locale,
  storeName,
  slug,
  active,
}: {
  locale: Locale;
  storeName: string;
  slug: string;
  active: boolean;
}) {
  const t = getTranslations(locale, "storeSettings").heading;

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-headline text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">{richMessage(t.subtitle, { store: <bdi>{storeName}</bdi> })}</p>
      </div>
      {active && (
        <PillLink href={routes.store(locale, slug)} variant="line" className="min-h-11">
          {t.viewStore}
        </PillLink>
      )}
    </div>
  );
}
