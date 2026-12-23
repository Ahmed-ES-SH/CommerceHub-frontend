import type { ReactNode } from "react";
import DashboardFrame from "@/app/components/global/DashboardFrame";
import SessionWatch from "@/app/components/global/SessionWatch";
import VendorPanelActions from "@/app/components/vendorDashboard/shared/VendorPanelActions";
import VendorStoreBanner from "@/app/components/vendorDashboard/shared/VendorStoreBanner";
import VendorStoreName from "@/app/components/vendorDashboard/shared/VendorStoreName";
import VendorStoreWatch from "@/app/components/vendorDashboard/shared/VendorStoreWatch";
import VendorTopBarActions from "@/app/components/vendorDashboard/shared/VendorTopBarActions";
import { vendorNavRows } from "@/app/helpers/dashboard/vendorNavRows";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import type { Locale } from "@/app/lib/global/locales";
import type { SessionStore } from "@/app/lib/global/me";

/* The seller's store as the parts of the frame take it, from the sign-in data. */
function frameStore({ id, name, slug, status, status_reason, rejection_reason }: SessionStore): VendorStore {
  // An older API sends no status_reason.
  const reason = status_reason === undefined ? rejection_reason : status_reason;
  return { id: String(id), name, slug, status, reason };
}

/*
  The frame of the seller dashboard (build notes 04), for store owners only:
  the navigation, the store's name in the top bar and the banner of a store
  that is not open, on every page of the dashboard. It asks nothing about the
  store beyond who is signed in, so only the page that reads the store can fail
  on it. The pages check the seller again themselves, because the frame stays
  in place while the seller moves between them.
*/
export default async function VendorFrame({ locale, children }: { locale: Locale; children: ReactNode }) {
  const me = await requireStoreOwner(locale);

  const t = getTranslations(locale, "vendorFrame");
  const store = frameStore(me.store);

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
      <VendorStoreWatch store={me.store} />
      <VendorStoreBanner store={store} />
      {children}
    </DashboardFrame>
  );
}
