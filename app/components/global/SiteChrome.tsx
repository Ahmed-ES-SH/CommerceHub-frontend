import type { ReactNode } from "react";
import CartProvider from "@/app/components/global/CartProvider";
import HomeHasFeaturedProvider from "@/app/components/global/HomeHasFeaturedProvider";
import SiteFooter from "@/app/components/global/SiteFooter";
import SiteHeader from "@/app/components/global/SiteHeader";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

type SiteChromeProps = {
  locale: Locale;
  /** The namespaces this area's client components read, besides those of the root layout. */
  messages: Partial<Messages>;
  children: ReactNode;
};

/*
  The platform frame of every page outside the seller and admin dashboards:
  the public website, the auth pages, the shopper's dashboard, Create store
  and page not found. It is the only place that renders the site's header and
  footer, with the guest cart and the toast they need.
*/
export default async function SiteChrome({ locale, messages, children }: SiteChromeProps) {
  const { featured, stores } = await getHomeData();
  const hasFeatured = featured.length > 0;

  return (
    <TranslationsProvider messages={messages}>
      <CartProvider>
        <ToastProvider>
          <HomeHasFeaturedProvider hasFeatured={hasFeatured}>
            <SiteHeader locale={locale} />
            {children}
          </HomeHasFeaturedProvider>
          <SiteFooter locale={locale} stores={stores} hasFeatured={hasFeatured} />
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
