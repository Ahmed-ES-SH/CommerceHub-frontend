import { notFound } from "next/navigation";
import CartProvider from "@/app/components/website/shared/CartProvider";
import SiteFooter from "@/app/components/website/shared/SiteFooter";
import SiteHeader from "@/app/components/website/shared/SiteHeader";
import ToastProvider from "@/app/components/website/shared/ToastProvider";
import { hasLocale } from "@/app/lib/global/locales";

// Public website pages: platform header and footer, the guest cart and the toast.
export default async function WebsiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <CartProvider>
      <ToastProvider>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </ToastProvider>
    </CartProvider>
  );
}
