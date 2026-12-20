import { notFound } from "next/navigation";
import { Suspense } from "react";
import CartProvider from "@/app/components/global/CartProvider";
import DashboardFrameLoading from "@/app/components/global/DashboardFrameLoading";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import VendorFrame from "@/app/components/vendorDashboard/shared/VendorFrame";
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

// The seller dashboard. The frame reads who is signed in, so it waits inside
// Suspense; nothing about the store stands outside it.
export default async function VendorFrameLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <CartProvider>
        <ToastProvider>
          <Suspense fallback={<DashboardFrameLoading />}>
            <VendorFrame locale={locale}>{children}</VendorFrame>
          </Suspense>
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
