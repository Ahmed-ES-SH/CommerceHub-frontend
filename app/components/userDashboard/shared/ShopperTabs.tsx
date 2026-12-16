import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

const pill =
  "inline-flex h-11 items-center justify-center rounded-full px-6 text-[0.95rem] font-bold whitespace-nowrap focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marigold";

type ShopperTabsProps = {
  locale: Locale;
  /** The nav's accessible name, from the page's own namespace. */
  label: string;
  current: "orders" | "account";
};

/*
  The two shopper pages as a labelled nav. The current page is still a link,
  marked with aria-current, so the row reads the same to every visitor.
*/
export default function ShopperTabs({ locale, label, current }: ShopperTabsProps) {
  const common = getTranslations(locale, "common");
  const tabs = [
    { key: "orders", href: routes.myOrders(locale), text: common.account.myOrders },
    { key: "account", href: routes.account(locale), text: common.account.accountSettings },
  ] as const;

  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-3">
      {tabs.map((tab) => {
        const active = tab.key === current;
        return (
          <Link
            key={tab.key}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              pill,
              active
                ? "bg-canvas-white text-awning-cobalt-deep"
                : "border-2 border-canvas-white text-canvas-white transition-colors duration-150 hover:bg-canvas-white hover:text-night-ink",
            )}
          >
            {tab.text}
          </Link>
        );
      })}
    </nav>
  );
}
