import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { getMyOrder } from "@/app/helpers/dashboard/getMyOrder";
import OrderDetails from "@/app/components/userDashboard/orders/orderNumber/OrderDetails";
import OrderDetailsLoading from "@/app/components/userDashboard/orders/orderNumber/OrderDetailsLoading";
import SignedInOnly from "@/app/components/userDashboard/shared/SignedInOnly";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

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
      <SignedInOnly
        locale={locale}
        returnTo={routes.myOrder(locale, orderNumber)}
        fallback={<OrderDetailsLoading locale={locale} />}
      >
        <OrderDetails locale={locale} order={order} />
      </SignedInOnly>
    </TranslationsProvider>
  );
}
