import AccountMenu from "@/app/components/global/AccountMenu";
import HeaderCartLink from "@/app/components/global/HeaderCartLink";
import HeaderFeaturedLink from "@/app/components/global/HeaderFeaturedLink";
import HeaderStoresLink from "@/app/components/global/HeaderStoresLink";
import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import SellLink from "@/app/components/global/SellLink";
import SiteLogo from "@/app/components/global/SiteLogo";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

const navLink =
  "border-b-[3px] border-transparent py-1.5 no-underline transition-colors duration-150 hover:border-awning-cobalt aria-[current=page]:border-awning-cobalt";

/*
  DESIGN.md, Navigation: the one navbar of the public, auth and shopper
  pages. A sticky white signboard with the logo, and the rolled-up awning
  along its lower edge. Section links hide below 1080px, where the account
  menu carries them, and "Sign in" below 560px; language and cart always stay.
*/
export default function SiteHeader({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "common").header;

  return (
    <header className="sticky top-0 z-40 bg-canvas-white text-night-ink print:hidden">
      <a
        href="#main"
        className="sr-only rounded-full bg-marigold px-4 py-2 font-bold text-night-ink focus:not-sr-only focus:absolute focus:start-4 focus:top-3"
      >
        {t.skip}
      </a>
      <div className="site-wrap flex h-16 items-center gap-9 max-md:gap-4 sm:h-18">
        <SiteLogo href={routes.home(locale)} label={t.home} />
        <nav aria-label={t.nav} className="flex gap-[26px] font-semibold max-lg:hidden">
          <HeaderFeaturedLink locale={locale} className={navLink} />
          <HeaderStoresLink locale={locale} className={navLink}>
            {t.stores}
          </HeaderStoresLink>
          <SellLink locale={locale} className={navLink}>
            {t.sell}
          </SellLink>
        </nav>
        <div className="ms-auto flex items-center gap-5 text-[0.95rem] font-semibold max-md:gap-3.5">
          <LanguageSwitcher />
          <AccountMenu />
          <HeaderCartLink />
        </div>
      </div>
      <div className="awning-edge" aria-hidden="true" />
    </header>
  );
}
