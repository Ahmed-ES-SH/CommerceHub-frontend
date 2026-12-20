import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/global/SiteChrome";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that client components on auth pages read. The error boundary reads
// "errorPages" and "street".
const namespaces = ["auth", "register", "resetPassword", "errorPages", "street"] as const;

// Auth pages (login, register, password and email): the same header and
// footer as the rest of the site around each page.
export default async function AuthLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <SiteChrome locale={locale} messages={pickMessages(locale, namespaces)}>
      {children}
    </SiteChrome>
  );
}
