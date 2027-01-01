import Link from "next/link";
import type { ReactNode } from "react";
import FooterGroup from "@/app/components/global/FooterGroup";
import SellLink from "@/app/components/global/SellLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export type FooterNavProps = {
  locale: Locale;
  /** The stores on the street, in street order. */
  stores: Pick<StoreCard, "slug" | "name">[];
  /** The home page has a Featured section to link to. */
  hasFeatured: boolean;
};

/** The footer names the first stores only; "All stores" leads to the rest. */
const STORES_SHOWN = 6;

const footerLink =
  "inline-flex items-center py-1 text-ink-light no-underline underline-offset-4 hover:text-canvas-white hover:underline pointer-coarse:min-h-11";

function linkRow(href: string, label: ReactNode) {
  return (
    <li key={href}>
      <Link href={href} className={footerLink}>
        {label}
      </Link>
    </li>
  );
}

/*
  The ways through the site, in four lists; without a store there is no list
  of stores. Store names are plain text here, because the footer is the
  platform's (DESIGN.md, the Own Type Rule).
*/
export default function FooterNav({ locale, stores, hasFeatured }: FooterNavProps) {
  const { footer, header, account } = getTranslations(locale, "common");

  return (
    <nav aria-label={footer.nav} className="grid grid-cols-2 gap-x-7 gap-y-9 md:grid-cols-4 lg:pt-12">
      <FooterGroup title={footer.shop}>
        {linkRow(routes.search(locale), footer.searchProducts)}
        {hasFeatured && linkRow(routes.home(locale) + "#featured", header.featured)}
        {linkRow(routes.stores(locale), footer.allStores)}
        {linkRow(routes.cart(locale), header.cart)}
      </FooterGroup>
      {stores.length > 0 && (
        <FooterGroup title={footer.stores}>
          {stores
            .slice(0, STORES_SHOWN)
            .map((store) => linkRow(routes.store(locale, store.slug), <bdi>{store.name}</bdi>))}
        </FooterGroup>
      )}
      <FooterGroup title={footer.sell}>
        <li>
          <SellLink locale={locale} className={footerLink}>
            {footer.openStore}
          </SellLink>
        </li>
        {linkRow(routes.vendor.overview(locale), account.sellerDashboard)}
      </FooterGroup>
      <FooterGroup title={account.account}>
        {linkRow(routes.myOrders(locale), account.myOrders)}
        {linkRow(routes.account(locale), account.accountSettings)}
      </FooterGroup>
    </nav>
  );
}
