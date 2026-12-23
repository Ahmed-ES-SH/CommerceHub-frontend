import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaymentResultFailure from "@/app/components/website/checkout/storeSlug/return/PaymentResultFailure";
import PaymentResultPage from "@/app/components/website/checkout/storeSlug/return/PaymentResultPage";
import {
  redirectToSignIn,
  requireSignedIn,
  SessionUnavailableError,
} from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getPaymentResult } from "@/app/helpers/website/getPaymentResult";
import { hasLocale, type Locale } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/me";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/checkout/[storeSlug]/return">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "paymentResult");
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    robots: { index: false, follow: false },
  };
}

/** The signed-in shopper, or null when Laravel can't say who it is. */
async function findShopper(locale: Locale): Promise<Me | null> {
  try {
    return await requireSignedIn(locale);
  } catch (error) {
    if (error instanceof SessionUnavailableError) return null;
    throw error;
  }
}

export default async function PaymentResultRoute({
  params,
  searchParams,
}: PageProps<"/[locale]/checkout/[storeSlug]/return">) {
  const { locale, storeSlug } = await params;
  if (!hasLocale(locale)) notFound();
  const { order, canceled } = await searchParams;
  const shopper = await findShopper(locale);
  if (!shopper) return <PaymentResultFailure />;

  const answer = await getPaymentResult({
    orderNumber: typeof order === "string" ? order : "",
    storeSlug,
    locale,
    // Laravel adds it to the address for a shopper who leaves Stripe without paying.
    canceled: canceled === "1",
  });
  switch (answer.kind) {
    case "ok":
      return <PaymentResultPage locale={locale} result={answer.result} buyerId={shopper.id} />;
    case "notFound":
      return notFound();
    case "signedOut":
      return redirectToSignIn(locale);
    case "failed":
      return <PaymentResultFailure />;
  }
}
