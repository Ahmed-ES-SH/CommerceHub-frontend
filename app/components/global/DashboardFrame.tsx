import type { ReactNode } from "react";
import DashboardMobileMenu from "@/app/components/global/DashboardMobileMenu";
import DashboardNavList from "@/app/components/global/DashboardNavList";
import SiteLogo from "@/app/components/global/SiteLogo";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** One row of the dashboard's navigation. */
export type DashboardNavItem = {
  /** The row's key. */
  id: string;
  /** The row's word. */
  label: string;
  /** The address the row opens. */
  href: string;
  /** The icon at the start of the row. */
  icon: ReactNode;
  /** After the word, such as a count; it places itself at the end of the row. */
  badge?: ReactNode;
  /**
    The row is current only on its own address, and not on the pages under
    it. The dashboard's own page uses it.
  */
  exact?: boolean;
};

/** The words the frame says for itself. */
export type DashboardFrameLabels = {
  /** The name of the navigation, for screen readers. */
  nav: string;
  /** The name of the menu button, for screen readers. */
  menu: string;
  /** The name of the close button in the mobile panel. */
  close: string;
};

export type DashboardFrameProps = {
  /** The page's language. */
  locale: Locale;
  /** The frame's words. */
  labels: DashboardFrameLabels;
  /** The rows of the navigation, in order. */
  nav: DashboardNavItem[];
  /** On the menu button of small screens, such as a count; it places itself there. */
  menuBadge?: ReactNode;
  /** A band under the top bar: the demo strip of the admin dashboard. */
  strip?: ReactNode;
  /** Beside the logo: the store's name. */
  brand?: ReactNode;
  /** At the other end of the top bar: the store link, the language, the account. */
  actions?: ReactNode;
  /** At the foot of the mobile panel: the store link and the language. */
  panelExtra?: ReactNode;
  /** The page itself. */
  children: ReactNode;
};

/*
  The frame of the dashboards (build notes 04 and 10): a white top bar with
  the logo in place of the site's header and footer, a Night Ink side
  navigation, and the page's content beside it. It knows
  nothing about vendors; the area gives it the rows, the words and the parts
  that are its own. The side navigation stays in place while a long page
  scrolls, and scrolls by itself in a short window. It is hidden on small
  screens, where the menu button opens the same rows in a panel.
*/
export default function DashboardFrame({
  locale,
  labels,
  nav,
  menuBadge,
  strip,
  brand,
  actions,
  panelExtra,
  children,
}: DashboardFrameProps) {
  const common = getTranslations(locale, "common");

  return (
    // --frame-top is where the sticky side navigation starts: under the 64px
    // bar, and under the 44px strip while there is one.
    <div className="flex min-h-full flex-1 flex-col bg-pavement text-night-ink print:bg-white [--frame-top:4rem] has-[[data-frame-strip]>*]:[--frame-top:calc(4rem+44px)]">
      <header className="sticky top-0 z-40 flex h-16 items-center border-b border-kerb-line bg-canvas-white px-4 max-sm:px-3 text-night-ink print:hidden">
        <a
          href="#main"
          className="sr-only rounded-full bg-marigold px-4 py-2 font-bold text-night-ink focus:not-sr-only focus:absolute focus:start-4 focus:top-3"
        >
          {common.header.skip}
        </a>
        <div className="flex w-full items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <DashboardMobileMenu items={nav} labels={labels} badge={menuBadge} extra={panelExtra} />
            <SiteLogo href={routes.home(locale)} label={common.header.home} />
            {brand}
          </div>
          <div className="flex shrink-0 items-center gap-6">{actions}</div>
        </div>
      </header>
      <div data-frame-strip="" className="contents print:hidden">
        {strip}
      </div>
      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="focus-on-dark hidden w-60 shrink-0 bg-night-ink text-ink-light lg:block print:hidden">
          <div className="sticky top-(--frame-top) max-h-[calc(100dvh-var(--frame-top))] overflow-y-auto px-4 py-6">
            <DashboardNavList items={nav} label={labels.nav} />
          </div>
        </aside>
        <main id="main" className="flex min-w-0 flex-1 flex-col gap-6 p-6 print:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}
