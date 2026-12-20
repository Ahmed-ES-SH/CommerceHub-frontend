import type { ReactNode } from "react";
import DashboardFrame from "@/app/components/global/DashboardFrame";
import SessionWatch from "@/app/components/global/SessionWatch";
import VendorPanelActions from "@/app/components/vendorDashboard/shared/VendorPanelActions";
import VendorStoreBanner from "@/app/components/vendorDashboard/shared/VendorStoreBanner";
import VendorStoreName from "@/app/components/vendorDashboard/shared/VendorStoreName";
import VendorTopBarActions from "@/app/components/vendorDashboard/shared/VendorTopBarActions";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { vendorNavRows } from "@/app/helpers/dashboard/vendorNavRows";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The frame of the seller dashboard (build notes 04), for store owners only:
  the navigation, the store's name in the top bar and the banner of a store
  that is not open, on every page of the dashboard. It cannot read the
  address, so the banner reads the state switch in the browser. The pages
  check the seller again themselves, because the frame stays in place while
  the seller moves between them.
*/
export default async function VendorFrame({ locale, children }: { locale: Locale; children: ReactNode }) {
  const me = await requireStoreOwner(locale);

  const t = getTranslations(locale, "vendorFrame");
  const store = getVendorStore();

  return (
    <DashboardFrame
      locale={locale}
      labels={{ nav: t.frame.nav, menu: t.frame.menu, close: t.frame.close }}
      nav={vendorNavRows(locale, t.nav)}
      brand={<VendorStoreName store={store} />}
      actions={<VendorTopBarActions locale={locale} store={store} />}
      panelExtra={<VendorPanelActions locale={locale} store={store} />}
    >
      <SessionWatch userId={me.id} />
      <VendorStoreBanner store={store} />
      {children}
    </DashboardFrame>
  );
}
