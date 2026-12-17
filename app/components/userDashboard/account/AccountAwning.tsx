import ShopperTabs from "@/app/components/userDashboard/shared/ShopperTabs";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The striped awning over Account settings (build notes 17): the title, one
  line under it, and the two shopper tabs side by side, also on a phone.
  "Account settings" is the current page, still a link marked aria-current.
*/
export default function AccountAwning({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "account");

  return (
    <section aria-label={t.title} className="awning-compact focus-on-dark">
      <div className="site-wrap flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-tool-title text-canvas-white">{t.title}</h1>
          <p className="text-[0.98rem] text-awning-mist">{t.lede}</p>
        </div>
        <ShopperTabs locale={locale} label={t.sections} current="account" />
      </div>
    </section>
  );
}
