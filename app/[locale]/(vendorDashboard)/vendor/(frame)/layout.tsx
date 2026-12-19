import { notFound } from "next/navigation";
import CartProvider from "@/app/components/global/CartProvider";
import DashboardFrame from "@/app/components/global/DashboardFrame";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import VendorPanelActions from "@/app/components/vendorDashboard/shared/VendorPanelActions";
import VendorStoreBanner from "@/app/components/vendorDashboard/shared/VendorStoreBanner";
import VendorStoreName from "@/app/components/vendorDashboard/shared/VendorStoreName";
import VendorTopBarActions from "@/app/components/vendorDashboard/shared/VendorTopBarActions";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { vendorNavRows } from "@/app/helpers/dashboard/vendorNavRows";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that client components in the frame and on the seller's pages read.
// Store settings and Store theme use words of "createStore"; the previews show
// the storefront's own sections, which read "storefront".
const namespaces = [
  "vendorFrame",
  "vendorOverview",
  "vendorProducts",
  "productForm",
  "stockAdjust",
  "vendorOrders",
  "vendorBalance",
  "storeSettings",
  "createStore",
  "landingPage",
  "storeTheme",
  "storefront",
  "coupons",
  "couponForm",
  "subscribers",
] as const;

/*
  The seller dashboard (build notes 04): the frame, the store's name in the
  top bar and the banner of a store that is not open, on every page of the
  dashboard. The layout cannot read the address, so the banner reads the
  state switch in the browser.
*/
export default async function VendorFrameLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const t = getTranslations(locale, "vendorFrame");
  const store = getVendorStore();
  const nav = vendorNavRows(locale, t.nav);

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <CartProvider>
        <ToastProvider>
          <DashboardFrame
            locale={locale}
            labels={{ nav: t.frame.nav, menu: t.frame.menu, close: t.frame.close }}
            nav={nav}
            brand={<VendorStoreName store={store} demoLabel={t.topBar.demoStore} />}
            actions={<VendorTopBarActions locale={locale} store={store} />}
            panelExtra={<VendorPanelActions locale={locale} store={store} />}
          >
            <VendorStoreBanner store={store} />
            {children}
          </DashboardFrame>
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
