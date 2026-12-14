"use client";

import AccountMenu from "@/app/components/global/AccountMenu";
import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import SiteLogo from "@/app/components/global/SiteLogo";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The bar of the Create store page. It has no side navigation: the page sits
  outside the dashboard frame (research R11), so the bar carries the wordmark,
  the language and the account menu only.
*/
export default function CreateStoreTopBar({ locale }: { locale: Locale }) {
  const t = useTranslation("common.header");

  return (
    <header className="focus-on-dark sticky top-0 z-30 bg-awning-cobalt-deep text-canvas-white">
      <a
        href="#main"
        className="sr-only rounded-full bg-marigold px-4 py-2 font-bold text-night-ink focus:not-sr-only focus:absolute focus:start-4 focus:top-3"
      >
        {t.skip}
      </a>
      <div className="site-wrap flex h-16 items-center gap-7 max-sm:gap-4">
        <SiteLogo href={routes.home(locale)} label={t.home} />
        <div className="ms-auto flex items-center gap-[18px] text-[0.95rem] font-semibold max-sm:gap-3.5">
          <LanguageSwitcher />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
