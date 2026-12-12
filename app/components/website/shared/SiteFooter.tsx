import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";

// DESIGN.md, Navigation: Night Ink band, Ink Haze text, light underlined
// links and the demo disclosure.
export default function SiteFooter({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "common").footer;

  return (
    <footer className="focus-on-dark border-t border-ink-rule bg-night-ink pt-9 pb-11 text-[0.9rem] text-ink-haze">
      <div className="site-wrap flex flex-wrap justify-between gap-x-7 gap-y-3">
        <p className="m-0">{t.disclosure}</p>
        <nav aria-label={t.nav} className="flex flex-wrap gap-[22px]">
          <Link href={routes.login(locale)} className="text-ink-light underline underline-offset-4">
            {t.demoAccounts}
          </Link>
          <Link href={routes.about(locale)} className="text-ink-light underline underline-offset-4">
            {t.howBuilt}
          </Link>
          <Link href={routes.register(locale)} className="text-ink-light underline underline-offset-4">
            {t.openStore}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
