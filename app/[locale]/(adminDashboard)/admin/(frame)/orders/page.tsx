import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import AdminOrdersLoading from "@/app/components/adminDashboard/admin/orders/AdminOrdersLoading";
import AdminOrdersScreen, {
  type AdminOrdersSearchParams,
} from "@/app/components/adminDashboard/admin/orders/AdminOrdersScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read; the badges and filters read "status".
const namespaces = ["adminOrders", "status"] as const;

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
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<AdminOrdersLoading locale={locale} />}>
        <AdminOrdersScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
