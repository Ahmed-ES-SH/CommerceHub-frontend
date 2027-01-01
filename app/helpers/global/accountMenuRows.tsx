import { LogOut, Settings, ShieldCheck, ShoppingBag, Store } from "lucide-react";
import type { ReactNode } from "react";
import type { MenuRow } from "@/app/components/ui/Menu";
import { accountMenuItems, accountStoreLine, type AccountMenuItem } from "@/app/lib/global/accountMenu";
import type { Locale } from "@/app/lib/global/locales";
import type { Me, SessionStore } from "@/app/lib/global/me";
import { routes } from "@/app/lib/global/routes";
import type { Messages } from "@/app/lib/global/translations";

/** The words the account menu shows. */
type AccountMenuTexts = Messages["common"]["account"];

export type AccountMenuOptions = {
  /** The person who is signed in. */
  me: Me;
  /** The page's language. */
  locale: Locale;
  /** The address of the page, to mark the row of the page that is open. */
  pathname: string;
  /** The menu's words. */
  texts: AccountMenuTexts;
  /** The sign-out is running. */
  signingOut: boolean;
  /** What the sign-out row does. */
  onSignOut: () => void;
};

/*
  The rows of the account menu (build notes 16). Each row is one page the
  signed-in person may open, with its icon; the seller dashboard also says
  which store it is, or why that store is not open.
*/
export function accountMenuRows(options: AccountMenuOptions): MenuRow[] {
  return accountMenuItems(options.me).map((item) => rowFor(item, options));
}

function rowFor(item: AccountMenuItem, options: AccountMenuOptions): MenuRow {
  switch (item) {
    case "myOrders":
      return myOrdersRow(options);
    case "accountSettings":
      return accountSettingsRow(options);
    case "sellerDashboard":
      return sellerDashboardRow(options);
    case "openStore":
      return openStoreRow(options);
    case "adminDashboard":
      return adminDashboardRow(options);
    case "signOut":
      return signOutRow(options);
  }
}

function myOrdersRow(options: AccountMenuOptions): MenuRow {
  const href = routes.myOrders(options.locale);
  return {
    id: "myOrders",
    label: options.texts.myOrders,
    icon: <ShoppingBag className="size-6" />,
    href,
    current: options.pathname === href,
  };
}

function accountSettingsRow(options: AccountMenuOptions): MenuRow {
  const href = routes.account(options.locale);
  return {
    id: "accountSettings",
    label: options.texts.accountSettings,
    icon: <Settings className="size-6" />,
    href,
    current: options.pathname === href,
  };
}

function sellerDashboardRow(options: AccountMenuOptions): MenuRow {
  const { store } = options.me;
  const href = routes.vendor.overview(options.locale);
  return {
    id: "sellerDashboard",
    label: options.texts.sellerDashboard,
    icon: <Store className="size-6" />,
    href,
    hint: store ? storeLine(store, options.texts) : undefined,
    divider: true,
    current: options.pathname === href,
  };
}

function openStoreRow(options: AccountMenuOptions): MenuRow {
  const href = routes.vendor.createStore(options.locale);
  return {
    id: "openStore",
    label: options.texts.openStore,
    icon: <Store className="size-6" />,
    href,
    // A demo account without a store can't open one.
    hint: options.me.demo_role ? options.texts.openStoreDemo : undefined,
    divider: true,
    current: options.pathname === href,
  };
}

function adminDashboardRow(options: AccountMenuOptions): MenuRow {
  const href = routes.admin.overview(options.locale);
  return {
    id: "adminDashboard",
    label: options.texts.adminDashboard,
    icon: <ShieldCheck className="size-6" />,
    href,
    current: options.pathname === href,
  };
}

function signOutRow(options: AccountMenuOptions): MenuRow {
  return {
    id: "signOut",
    label: options.signingOut ? options.texts.signingOut : options.texts.signOut,
    icon: <LogOut className="size-6" />,
    divider: true,
    disabled: options.signingOut,
    onSelect: (event) => {
      // The menu stays open while the sign-out runs, and when it fails.
      event.preventDefault();
      options.onSignOut();
    },
  };
}

/** The line under the seller dashboard row: the store's name, or why it is closed. */
function storeLine(store: SessionStore, texts: AccountMenuTexts): ReactNode {
  const line = accountStoreLine(store);
  // The store's name is written in either script.
  if (line.kind === "name") return <bdi>{line.name}</bdi>;
  if (line.status === "waiting") return texts.storeWaiting;
  if (line.status === "rejected") return texts.storeRejected;
  return texts.storeSuspended;
}
