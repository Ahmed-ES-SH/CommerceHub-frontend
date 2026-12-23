import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminPayoutsLoading from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsLoading";
import AdminPayoutsScreen, {
  type AdminPayoutsSearchParams,
} from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsScreen";
import AdminSampleNote from "@/app/components/adminDashboard/shared/AdminSampleNote";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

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
    <>
      <AdminSampleNote />
      <Suspense fallback={<AdminPayoutsLoading locale={locale} />}>
        <AdminPayoutsScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
