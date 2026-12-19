import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminStoreLoading from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreLoading";
import AdminStoreScreen, {
  type AdminStoreSearchParams,
} from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type AdminStorePageProps = {
  params: Promise<{ locale: string; storeId: string }>;
  searchParams: AdminStoreSearchParams;
};

export async function generateMetadata({ params }: AdminStorePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "adminStores").details;
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D3 Store details (build notes 11): what the store says, its history and
  balance, and the decision about it. The store in the path is only known
  when the page is asked for, so Next.js needs params read inside Suspense;
  the frame stands while the page loads.
*/
export default function AdminStorePage({ params, searchParams }: AdminStorePageProps) {
  return (
    <Suspense fallback={<AdminStoreLoading />}>
      {params.then(({ locale, storeId }) => {
        if (!hasLocale(locale)) notFound();
        return (
          <Suspense fallback={<AdminStoreLoading locale={locale} />}>
            <AdminStoreScreen locale={locale} storeId={storeId} searchParams={searchParams} />
          </Suspense>
        );
      })}
    </Suspense>
  );
}
