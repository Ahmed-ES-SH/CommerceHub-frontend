import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

// An address that matches no route. Nothing is known of it before it is asked
// for, so the route may block.
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[...rest]">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "errorPages");
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function UnknownAddressPage() {
  // Drawn per request, like the title, which needs the address. Without this
  // the build would prepare the not-found page in advance.
  await connection();
  notFound();
}
