import type { ReactNode } from "react";
import CartProvider from "@/app/components/global/CartProvider";
import SiteFooter from "@/app/components/global/SiteFooter";
import SiteHeader from "@/app/components/global/SiteHeader";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

type SiteChromeProps = {
  locale: Locale;
  /** The namespaces the client components of this area read. */
  messages: Partial<Messages>;
  children: ReactNode;
};

/*
  The platform frame of the public website and the shopper's dashboard
  (contracts/routes.md): the header with its account menu and cart, the
  footer, the guest cart and the toast. Both areas need the same chrome, so
  it lives here rather than in either layout.
*/
export default function SiteChrome({ locale, messages, children }: SiteChromeProps) {
  return (
    <TranslationsProvider messages={messages}>
      <CartProvider>
        <ToastProvider>
          <SiteHeader locale={locale} />
          {children}
          <SiteFooter locale={locale} />
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
