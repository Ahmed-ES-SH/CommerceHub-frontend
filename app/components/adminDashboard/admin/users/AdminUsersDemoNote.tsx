import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  Says that people are hidden. It shows only when the answer really hid them,
  so it follows the scenario of the request and not the session in the browser.
*/
export default function AdminUsersDemoNote({ locale, scenario }: { locale: Locale; scenario: string }) {
  if (scenario !== "demo") return null;
  return <p className="text-[0.92rem] font-semibold text-dusk-ink">{getTranslations(locale, "users").demoNote}</p>;
}
