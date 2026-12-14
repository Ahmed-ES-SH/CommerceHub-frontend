import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import AccountLoading from "@/app/components/userDashboard/account/AccountLoading";
import AccountScreen, {
  type AccountSearchParams,
} from "@/app/components/userDashboard/account/AccountScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

type AccountPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AccountSearchParams;
};

export async function generateMetadata({ params }: AccountPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "account");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  C6 Account settings (build notes 17). The review switch `?mock=` is read
  inside the Suspense boundary, so the static shell stands while the account
  loads. "auth" brings the Show and Hide words of the password fields.
*/
export default async function AccountPage({ params, searchParams }: AccountPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, ["account", "auth"])}>
      <Suspense fallback={<AccountLoading locale={locale} />}>
        <AccountScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
