import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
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
    <DashboardPageHeading
      title={t.title}
      description={richMessage(t.subtitle, { store: <bdi>{storeName}</bdi> })}
      action={active && <PillLink href={routes.store(locale, slug)}>{t.viewStore}</PillLink>}
    />
  );
}
