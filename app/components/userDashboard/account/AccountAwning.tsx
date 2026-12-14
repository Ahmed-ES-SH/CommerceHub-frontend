import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

const pill =
  "inline-flex h-11 items-center justify-center rounded-full px-6 text-[0.95rem] font-bold whitespace-nowrap focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marigold";

/*
  The striped awning over Account settings (build notes 17): the title, one
  line under it, and the two shopper tabs side by side, also on a phone.
  "Account settings" is the current page; "My orders" is P1.
*/
export default function AccountAwning({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "account");
  const common = getTranslations(locale, "common");

  return (
    <section aria-label={t.title} className="awning focus-on-dark">
      <div className="site-wrap flex flex-col gap-6 pt-[42px] pb-[38px] lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-headline">{t.title}</h1>
          <p className="text-[1.06rem] text-awning-mist">{t.lede}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={routes.myOrders(locale)}
            className={cn(
              pill,
              "border-2 border-canvas-white text-canvas-white transition-colors duration-150 hover:bg-canvas-white hover:text-night-ink",
            )}
          >
            {common.account.myOrders}
          </Link>
          <span aria-current="page" className={cn(pill, "bg-canvas-white text-awning-cobalt-deep")}>
            {common.account.accountSettings}
          </span>
        </div>
      </div>
    </section>
  );
}
