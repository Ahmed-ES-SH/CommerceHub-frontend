import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import OrderDetailsLoading from "@/app/components/userDashboard/orders/orderNumber/OrderDetailsLoading";
import OrderDetailsScreen from "@/app/components/userDashboard/orders/orderNumber/OrderDetailsScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { hasLocale } from "@/app/lib/global/locales";

export const instant = false;

type Props = {
  params: Promise<{ locale: string; orderNumber: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, orderNumber } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "myOrders");
  return {
    title: formatMessage(t.details.metaTitle, { number: orderNumber }),
    robots: { index: false, follow: false },
  };
}

export default async function OrderDetailsPage({ params }: Props) {
  const { locale, orderNumber } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <Suspense fallback={<OrderDetailsLoading locale={locale} />}>
      <OrderDetailsScreen locale={locale} orderNumber={orderNumber} />
    </Suspense>
  );
}
