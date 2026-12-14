import { notFound } from "next/navigation";
import AuthFooter from "@/app/components/auth/shared/AuthFooter";
import AuthHeader from "@/app/components/auth/shared/AuthHeader";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that client components on auth pages read.
const namespaces = ["auth", "common"] as const;

// Auth pages (login, register): the slim platform bar, the page on Pavement
// and the demo disclosure line. Platform layer only (DESIGN.md, Extending the System).
export default async function AuthLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <AuthHeader locale={locale} />
      {children}
      <AuthFooter locale={locale} />
    </TranslationsProvider>
  );
}
