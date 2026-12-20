import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminFrame from "@/app/components/adminDashboard/shared/AdminFrame";
import CartProvider from "@/app/components/global/CartProvider";
import DashboardFrameLoading from "@/app/components/global/DashboardFrameLoading";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that client components in the frame and on the admin pages read.
const namespaces = [
  "adminFrame",
  "adminOverview",
  "adminStores",
  "adminOrders",
  "adminOrderDetails",
  "payouts",
  "users",
  "categories",
  "featured",
] as const;

// The admin dashboard. The frame reads who is signed in, so it waits inside
// Suspense; nothing about the platform stands outside it.
export default async function AdminFrameLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      {/* The account menu empties the cart on sign-out. */}
      <CartProvider>
        <ToastProvider>
          <Suspense fallback={<DashboardFrameLoading />}>
            <AdminFrame locale={locale}>{children}</AdminFrame>
          </Suspense>
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
