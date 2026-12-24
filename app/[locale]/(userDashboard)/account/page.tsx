import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AccountLoading from "@/app/components/userDashboard/account/AccountLoading";
import AccountScreen from "@/app/components/userDashboard/account/AccountScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type AccountPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: AccountPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "account");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  C6 Account settings (build notes 17). The account loads inside the Suspense
  boundary, so the static shell stands meanwhile.
*/
export default async function AccountPage({ params }: AccountPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <Suspense fallback={<AccountLoading locale={locale} />}>
      <AccountScreen locale={locale} />
    </Suspense>
  );
}
