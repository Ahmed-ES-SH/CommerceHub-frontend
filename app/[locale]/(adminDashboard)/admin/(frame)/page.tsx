import { notFound, redirect } from "next/navigation";
import { hasLocale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export default async function AdminHomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  // SWAP POINT: research R5; session storage is UI state, not sign-in protection.
  redirect(routes.admin.stores(locale));
}
