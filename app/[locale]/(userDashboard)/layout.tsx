import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/global/SiteChrome";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the header, the footer, the order badges and the error
// boundary read (ErrorStreet renders ClosedStreetFront, which reads "street").
const namespaces = ["common", "status", "errorPages", "street"] as const;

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
