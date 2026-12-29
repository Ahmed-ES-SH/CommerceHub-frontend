import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Says that real people's names and emails are hidden from this viewer. */
export default function AdminUsersDemoNote({ locale }: { locale: Locale }) {
  return <p className="text-[0.92rem] font-semibold text-dusk-ink">{getTranslations(locale, "users").demoNote}</p>;
}
