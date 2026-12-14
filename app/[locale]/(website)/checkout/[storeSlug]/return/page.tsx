import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import PaymentResultPage from "@/app/components/website/checkout/storeSlug/return/PaymentResultPage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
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
  const paymentResult = orderNumber
    ? getPaymentResult({ orderNumber, storeSlug, locale, canceled })
    : null;
  if (!paymentResult) notFound();
  const shopperOrder = await getMyOrder(paymentResult.order.number);

  return (
    <TranslationsProvider messages={pickMessages(locale, ["paymentResult", "status"])}>
      <PaymentResultPage
        locale={locale}
        paymentResult={paymentResult}
        canSeeOrder={shopperOrder !== null}
      />
    </TranslationsProvider>
  );
}
