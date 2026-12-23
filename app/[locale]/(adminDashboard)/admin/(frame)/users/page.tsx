import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminUsersLoading from "@/app/components/adminDashboard/admin/users/AdminUsersLoading";
import AdminUsersScreen, {
  type AdminUsersSearchParams,
} from "@/app/components/adminDashboard/admin/users/AdminUsersScreen";
import AdminSampleNote from "@/app/components/adminDashboard/shared/AdminSampleNote";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type AdminUsersPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AdminUsersSearchParams;
};

export async function generateMetadata({ params }: AdminUsersPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "users");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D9 Users (build notes 13): a searchable, filterable and sortable read-only
  directory with role pills and numbered pages. Suspense stays unkeyed so searches keep focus.
*/
export default async function AdminUsersPage({ params, searchParams }: AdminUsersPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <AdminSampleNote />
      <Suspense fallback={<AdminUsersLoading locale={locale} />}>
        <AdminUsersScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
