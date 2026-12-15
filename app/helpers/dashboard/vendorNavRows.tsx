import {
  House,
  Mail,
  Package,
  ReceiptText,
  Settings,
  Store,
  TicketPercent,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { DashboardNavItem } from "@/app/components/global/DashboardFrame";
import { vendorNavPages, type VendorNavId } from "@/app/lib/dashboard/vendorNav";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The words of the navigation rows. */
export type VendorNavTexts = Record<VendorNavId, string>;

/*
  The rows of the seller dashboard's navigation (build notes 04). A row for a
  page that has not landed stays out; the switch in vendorNav.ts says which.
*/
export function vendorNavRows(locale: Locale, texts: VendorNavTexts): DashboardNavItem[] {
  const rows: {
    id: VendorNavId;
    label: string;
    href: string;
    icon: LucideIcon;
    exact?: boolean;
    alsoCurrentOn?: string[];
  }[] = [
    {
      id: "overview",
      label: texts.overview,
      href: routes.vendor.overview(locale),
      icon: House,
      // The dashboard's own page is current only on itself; the other rows
      // stay current on the pages under them.
      exact: true,
    },
    {
      id: "products",
      label: texts.products,
      href: routes.vendor.products(locale),
      icon: Package,
    },
    {
      id: "orders",
      label: texts.orders,
      href: routes.vendor.orders(locale),
      icon: ReceiptText,
    },
    {
      id: "balance",
      label: texts.balance,
      href: routes.vendor.balance(locale),
      icon: Wallet,
    },
    {
      id: "landingPage",
      label: texts.landingPage,
      href: routes.vendor.landingPage(locale),
      icon: Store,
      // Store theme is the other half of this page and has no row of its own.
      alsoCurrentOn: [routes.vendor.theme(locale)],
    },
    {
      id: "coupons",
      label: texts.coupons,
      href: routes.vendor.coupons(locale),
      icon: TicketPercent,
    },
    {
      id: "subscribers",
      label: texts.subscribers,
      href: routes.vendor.subscribers(locale),
      icon: Mail,
    },
    {
      id: "settings",
      label: texts.settings,
      href: routes.vendor.settings(locale),
      icon: Settings,
    },
  ];

  return rows
    .filter((row) => vendorNavPages[row.id])
    .map((row) => ({
      id: row.id,
      label: row.label,
      href: row.href,
      icon: <row.icon className="size-5" aria-hidden="true" focusable="false" />,
      exact: row.exact,
      alsoCurrentOn: row.alsoCurrentOn,
    }));
}
