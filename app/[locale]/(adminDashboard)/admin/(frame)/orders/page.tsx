import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminOrdersLoading from "@/app/components/adminDashboard/admin/orders/AdminOrdersLoading";
import AdminOrdersScreen, {
  type AdminOrdersSearchParams,
} from "@/app/components/adminDashboard/admin/orders/AdminOrdersScreen";
import AdminSampleNote from "@/app/components/adminDashboard/shared/AdminSampleNote";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type AdminOrdersPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AdminOrdersSearchParams;
};

export async function generateMetadata({ params }: AdminOrdersPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "adminOrders");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D5 Orders (build notes 12): the refund that still needs a person, the
  stores as a quick filter, and every order. The Suspense boundary has no
  key on purpose: a new filter keeps the old list, the focus and the open
  "Filters" panel until the new list is there.
*/
export default async function AdminOrdersPage({ params, searchParams }: AdminOrdersPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <AdminSampleNote />
      <Suspense fallback={<AdminOrdersLoading locale={locale} />}>
        <AdminOrdersScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
