import EmptyPanel from "@/app/components/global/EmptyPanel";
import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* Build notes 18: no orders yet, with the way to the store directory. */
export default function MyOrdersEmpty({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "myOrders").empty;

  return (
    <EmptyPanel
      title={t.title}
      body={t.body}
      action={
        <PillLink variant="accent" href={routes.stores(locale)} className="mt-4">
          {t.findStore}
        </PillLink>
      }
    />
  );
}
