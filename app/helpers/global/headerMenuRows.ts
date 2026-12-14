import type { MenuRow } from "@/app/components/ui/Menu";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { Messages } from "@/app/lib/global/translations";

/** The words the header shows. */
type HeaderTexts = Messages["common"]["header"];

/*
  The header links that hide below 1080px (build notes 16). The account menu
  carries them on the narrow screens, so both menus hold the same rows.
*/
export function headerMenuRows(locale: Locale, texts: HeaderTexts): MenuRow[] {
  return [
    {
      id: "featured",
      label: texts.featured,
      href: routes.home(locale) + "#featured",
      className: "lg:hidden",
    },
    { id: "stores", label: texts.stores, href: routes.stores(locale), className: "lg:hidden" },
  ];
}
