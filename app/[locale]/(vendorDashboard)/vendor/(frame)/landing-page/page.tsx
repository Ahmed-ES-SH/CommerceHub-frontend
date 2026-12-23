import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorSampleNote from "@/app/components/vendorDashboard/shared/VendorSampleNote";
import LandingPageLoading from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageLoading";
import LandingPageScreen, {
  type LandingPageSearchParams,
} from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorLandingPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: LandingPageSearchParams;
};

export async function generateMetadata({ params }: VendorLandingPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "landingPage");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V11 Landing page (build notes 19): the draft's sections, their order and
  their forms, with the storefront's own sections as a live preview, and the
  bar that publishes them.
*/
export default async function VendorLandingPage({ params, searchParams }: VendorLandingPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <VendorSampleNote />
      <Suspense fallback={<LandingPageLoading locale={locale} />}>
        <LandingPageScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
