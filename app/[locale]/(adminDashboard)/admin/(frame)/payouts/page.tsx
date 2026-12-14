import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import AdminPayoutsLoading from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsLoading";
import AdminPayoutsScreen, {
  type AdminPayoutsSearchParams,
} from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read; the status badge reads "status".
const namespaces = ["payouts", "status"] as const;

type AdminPayoutsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AdminPayoutsSearchParams;
};

export async function generateMetadata({ params }: AdminPayoutsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "payouts");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D8 Payouts (build notes 13): the form that records a payout, the balances
  and the recorded payouts. The address is read inside the screen's Suspense
  boundary, so the frame stands while the page loads.
*/
export default async function AdminPayoutsPage({ params, searchParams }: AdminPayoutsPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<AdminPayoutsLoading locale={locale} />}>
        <AdminPayoutsScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
