import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import SiteLogo from "@/app/components/global/SiteLogo";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The auth pages' slim platform bar (DESIGN.md, Navigation): Awning Cobalt
  Deep, the wordmark back to the street and the language switcher, which
  keeps the path and query (so a ?next= return path survives). No section
  links and no cart: the page has one job.
*/
export default function AuthHeader({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "common").header;

  return (
    <header className="focus-on-dark bg-awning-cobalt-deep text-canvas-white">
      <a
        href="#main"
        className="sr-only rounded-full bg-marigold px-4 py-2 font-bold text-night-ink focus:not-sr-only focus:absolute focus:start-4 focus:top-3"
      >
        {t.skip}
      </a>
      <div className="site-wrap flex h-16 items-center justify-between gap-6 text-[0.95rem] font-semibold">
        <SiteLogo href={`/${locale}`} label={t.home} />
        <LanguageSwitcher />
      </div>
    </header>
  );
}
