import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/global/SiteChrome";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that client components on the shopper's pages read. "auth" has the
// Show and Hide words of the password fields; the error boundary reads
// "errorPages" and "street".
const namespaces = ["account", "myOrders", "auth", "errorPages", "street"] as const;

/*
  The shopper's dashboard (contracts/routes.md, C4-C6): the website's header
  and footer around every page, so the cart and the account menu work here
  too.

  SWAP POINT (research R5): signing in is not enforced yet; the L1 auth task
  replaces these open pages with the session check the BFF cookie provides.
*/
export default async function UserDashboardLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <SiteChrome locale={locale} messages={pickMessages(locale, namespaces)}>
      {children}
    </SiteChrome>
  );
}
