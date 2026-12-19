import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/global/SiteChrome";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that client components on public pages read. The error pages
// read "errorPages" and "street".
const namespaces = [
  "home",
  "search",
  "storefront",
  "product",
  "cart",
  "checkout",
  "paymentResult",
  "unsubscribe",
  "street",
  "errorPages",
] as const;

// Public website pages: platform header and footer, the guest cart and the toast.
export default async function WebsiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <SiteChrome locale={locale} messages={pickMessages(locale, namespaces)}>
      {children}
    </SiteChrome>
  );
}
