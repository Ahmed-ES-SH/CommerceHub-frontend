import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

// The line under the /stores heading, with its link to the search page.
export default function StoresLede({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "directory").page;

  return richMessage(t.lede, {
    search: (
      <Link
        href={routes.search(locale)}
        className="font-semibold text-awning-cobalt underline underline-offset-4 pointer-coarse:py-2.5"
      >
        {t.ledeSearch}
      </Link>
    ),
  });
}
