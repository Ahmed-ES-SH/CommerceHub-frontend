import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaymentResultPage from "@/app/components/website/checkout/storeSlug/return/PaymentResultPage";
import { getCurrentUser, SessionUnavailableError } from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getMyOrder } from "@/app/helpers/dashboard/getMyOrder";
import { getPaymentResult } from "@/app/helpers/website/getPaymentResult";
import { hasLocale } from "@/app/lib/global/locales";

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

/*
  Someone who has just paid sees the payment's status even while nobody can
  say who is signed in; only the order's details wait for that.
*/
async function signedInUserId(): Promise<number | null> {
  try {
    return (await getCurrentUser())?.id ?? null;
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
  const query = await searchParams;
  const orderNumber = typeof query.order === "string" ? query.order.trim() : "";
  // Stripe sends the shopper back with canceled=1 when they left the payment
  // page without paying.
  const canceled = query.canceled === "1";
  const userId = await signedInUserId();
  const owned =
    orderNumber !== "" && userId !== null && (await getMyOrder(orderNumber)) !== null;
  const paymentResult = orderNumber
    ? getPaymentResult({ orderNumber, storeSlug, locale, canceled, owned })
    : null;
  if (!paymentResult) notFound();

  return <PaymentResultPage locale={locale} paymentResult={paymentResult} ownerId={owned ? userId : null} />;
}
