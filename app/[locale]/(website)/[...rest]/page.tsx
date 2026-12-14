import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

// An address that matches no route. The page reads nothing, so it is
// answered on the server and never as a soft 404.
export const instant = false;

// The states of the general error page (research R6): "?mock=error" opens
// it, and "?mock=failed" and "?mock=retrying" open it in that state.
const ERROR_SCENARIOS = ["error", "failed", "retrying"];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[...rest]">): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "errorPages");
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function UnknownAddressPage({
  searchParams,
}: PageProps<"/[locale]/[...rest]">) {
  const query = await searchParams;
  if (ERROR_SCENARIOS.includes(getMockScenario(query))) {
    throw new Error("The sample failure that opens the general error page.");
  }
  notFound();
}
