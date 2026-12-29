import type { ReactNode } from "react";
import {
  BellRing,
  Boxes,
  CreditCard,
  ReceiptText,
  ShieldCheck,
  Star,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { DashboardNavItem } from "@/app/components/global/DashboardFrame";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";

type AdminNavId =
  | "overview"
  | "stores"
  | "orders"
  | "alerts"
  | "payouts"
  | "users"
  | "categories"
  | "featured";

export type AdminNavTexts = Record<AdminNavId, string>;

type AdminNavDefinition = {
  id: AdminNavId;
  label: string;
  href: string;
  icon: LucideIcon;
  /** Current only on its own address, because every other row sits under it. */
  exact?: boolean;
};

function adminNavDefinitions(locale: Locale, texts: AdminNavTexts): AdminNavDefinition[] {
  return [
    { id: "overview", label: texts.overview, href: routes.admin.overview(locale), icon: ShieldCheck, exact: true },
    { id: "stores", label: texts.stores, href: routes.admin.stores(locale), icon: Store },
    { id: "orders", label: texts.orders, href: routes.admin.orders(locale), icon: ReceiptText },
    { id: "alerts", label: texts.alerts, href: routes.admin.alerts(locale), icon: BellRing },
    { id: "payouts", label: texts.payouts, href: routes.admin.payouts(locale), icon: CreditCard },
    { id: "users", label: texts.users, href: routes.admin.users(locale), icon: Users },
    { id: "categories", label: texts.categories, href: routes.admin.categories(locale), icon: Boxes },
    { id: "featured", label: texts.featured, href: routes.admin.featured(locale), icon: Star },
  ];
}

function dashboardNavItem(row: AdminNavDefinition): DashboardNavItem {
  return {
    id: row.id,
    label: row.label,
    href: row.href,
    exact: row.exact,
    icon: <row.icon className="size-5" aria-hidden="true" focusable="false" />,
  };
}

/** `alertsBadge` is drawn beside "Alerts": the number of open ones. */
export function adminNavRows(locale: Locale, texts: AdminNavTexts, alertsBadge?: ReactNode): DashboardNavItem[] {
  return adminNavDefinitions(locale, texts).map((row) => ({
    ...dashboardNavItem(row),
    badge: row.id === "alerts" ? alertsBadge : undefined,
  }));
}
