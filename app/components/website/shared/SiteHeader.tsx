import Link from "next/link";
import HeaderCartLink from "@/app/components/website/shared/HeaderCartLink";
import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import SiteLogo from "@/app/components/global/SiteLogo";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";

const navLink = "border-b-2 border-transparent py-1.5 no-underline hover:border-canvas-white";

/*
  DESIGN.md, Navigation: a sticky 64px Awning Cobalt Deep bar. Section links
  hide below 1080px and "Sign in" below 560px; language and cart always stay.
*/
export default function SiteHeader({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "common").header;

  return (
    <header className="focus-on-dark sticky top-0 z-40 bg-awning-cobalt-deep text-canvas-white">
      <a
        href="#main"
        className="sr-only rounded-full bg-marigold px-4 py-2 font-bold text-night-ink focus:not-sr-only focus:absolute focus:start-4 focus:top-3"
      >
        {t.skip}
      </a>
      <div className="site-wrap flex h-16 items-center gap-7 max-sm:gap-4">
        <SiteLogo href={routes.home(locale)} label={t.home} />
        <nav aria-label={t.nav} className="flex gap-[22px] text-[0.95rem] font-semibold max-lg:hidden">
          <Link href={`${routes.home(locale)}#featured`} className={navLink}>
            {t.featured}
          </Link>
          <Link href={routes.stores(locale)} className={navLink}>
            {t.stores}
          </Link>
          <Link href={routes.register(locale)} className={navLink}>
            {t.sell}
          </Link>
        </nav>
        <div className="ms-auto flex items-center gap-[18px] text-[0.95rem] font-semibold max-sm:gap-3.5">
          <LanguageSwitcher />
          <Link href={routes.login(locale)} className="no-underline max-sm:hidden">
            {t.signIn}
          </Link>
          <HeaderCartLink />
        </div>
      </div>
    </header>
  );
}
