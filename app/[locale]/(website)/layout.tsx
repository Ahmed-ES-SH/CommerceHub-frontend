import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/global/SiteChrome";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that client components on public pages read. The error pages
// read "errorPages": their client components need it, and the error
// boundary has no page of its own to hand the texts over.
const namespaces = ["common", "home", "search", "storefront", "street", "errorPages"] as const;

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
