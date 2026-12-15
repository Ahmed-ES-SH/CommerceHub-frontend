import { ArrowLeft } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The title of Store theme and the way back to the landing page builder (build notes 19). */
export default function StoreThemeHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "storeTheme").heading;

  return (
    <header className="flex flex-col gap-4">
      <PillLink href={routes.vendor.landingPage(locale)} variant="lineSmall" className="min-h-11 self-start">
        <span className="inline-flex items-center gap-2">
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" focusable="false" />
          {t.back}
        </span>
      </PillLink>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-headline text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
      </div>
    </header>
  );
}
