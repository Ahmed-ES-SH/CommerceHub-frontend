import { notFound } from "next/navigation";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts of this area's error page, which stands above the dashboard frame:
// the frame itself fails when nobody can say who is signed in.
const namespaces = ["errorPages", "street"] as const;

export default async function VendorDashboardLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return <TranslationsProvider messages={pickMessages(locale, namespaces)}>{children}</TranslationsProvider>;
}
