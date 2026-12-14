import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import MyOrdersLoading from "@/app/components/userDashboard/orders/MyOrdersLoading";
import MyOrdersScreen, {
  type MyOrdersSearchParams,
} from "@/app/components/userDashboard/orders/MyOrdersScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

type MyOrdersPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: MyOrdersSearchParams;
};

export async function generateMetadata({ params }: MyOrdersPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "myOrders");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  C4 My orders (build notes 18). `?page=` and the review switch `?mock=` are
  read inside the Suspense boundary, so the static shell stands while the
  orders load.
*/
export default async function MyOrdersPage({ params, searchParams }: MyOrdersPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, ["myOrders", "status"])}>
      <Suspense fallback={<MyOrdersLoading locale={locale} />}>
        <MyOrdersScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
