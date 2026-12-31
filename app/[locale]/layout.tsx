import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import AccountLanguageSync from "@/app/components/global/AccountLanguageSync";
import LocaleProvider from "@/app/components/global/LocaleProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { fontVariables } from "@/app/lib/global/fonts";
import { defaultLocale, hasLocale, localeDirection, locales } from "@/app/lib/global/locales";

// The texts that the areas share. Each area's layout adds its own.
const namespaces = ["common", "status"] as const;

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "meta");
  return { title: t.title, description: t.description };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// Root layout: every route lives under app/[locale] (see AGENTS.md, App structure).
export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      dir={localeDirection(locale)}
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LocaleProvider locale={locale}>
          <AccountLanguageSync />
          <TranslationsProvider messages={pickMessages(locale, namespaces)}>{children}</TranslationsProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
