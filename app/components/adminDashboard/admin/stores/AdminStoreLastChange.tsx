import LocalTime from "@/app/components/global/LocalTime";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The newest status change. When the badge already says the word, only the date is left (build notes 11). */
export default function AdminStoreLastChange({ locale, store }: { locale: Locale; store: AdminStoreRow }) {
  const t = getTranslations(locale, "adminStores").change;
  const change = store.last_change;
  if (!change) return null;

  return (
    <span className="text-[0.92rem] text-dusk-ink">
      {change.action !== store.status && `${t[change.action]} `}
      <LocalTime iso={change.at} locale={locale} kind="date" className="whitespace-nowrap" />
    </span>
  );
}
