import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { getMyOrder } from "@/app/helpers/dashboard/getMyOrder";
import OrderDetails from "@/app/components/userDashboard/orders/orderNumber/OrderDetails";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

export const instant = false;

type SearchParams = Record<string, string | string[] | undefined>;
type Props = { params: Promise<{ locale: string; orderNumber: string }>; searchParams: Promise<SearchParams> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, orderNumber } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "myOrders");
  return {
    title: formatMessage(t.details.metaTitle, { number: orderNumber }),
    robots: { index: false, follow: false },
  };
}

export default async function OrderDetailsPage({ params, searchParams }: Props) {
  const { locale, orderNumber } = await params;
  if (!hasLocale(locale)) notFound();
  const scenario = getMockScenario(await searchParams);
  const order = await getMyOrder(orderNumber, scenario);
  if (!order) notFound();
  return (
    <TranslationsProvider messages={pickMessages(locale, ["myOrders", "status"])}>
      <OrderDetails locale={locale} order={order} />
    </TranslationsProvider>
  );
}
