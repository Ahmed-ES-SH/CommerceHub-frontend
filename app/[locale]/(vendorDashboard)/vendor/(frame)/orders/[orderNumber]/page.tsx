import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorSampleNote from "@/app/components/vendorDashboard/shared/VendorSampleNote";
import VendorOrderLoading from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderLoading";
import VendorOrderScreen, {
  type VendorOrderSearchParams,
} from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderScreen";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorOrderPageProps = {
  params: Promise<{ locale: string; orderNumber: string }>;
  searchParams: VendorOrderSearchParams;
};

export async function generateMetadata({ params }: VendorOrderPageProps): Promise<Metadata> {
  const { locale, orderNumber } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "vendorOrders");
  return {
    title: formatMessage(t.orderMetaTitle, { number: orderNumber }),
    description: t.orderMetaDescription,
  };
}

/*
  V8 Order details (build notes 7): the delivery steps, the items, what the
  customer paid, what the seller earns, the timeline and the cancel row. The
  number is only known when the page is asked for, so Next.js needs params
  read inside Suspense; the frame stands while the page loads.
*/
export default function VendorOrderPage({ params, searchParams }: VendorOrderPageProps) {
  return (
    <>
      <VendorSampleNote />
      <Suspense fallback={<VendorOrderLoading />}>
        {params.then(({ locale, orderNumber }) => {
          if (!hasLocale(locale)) notFound();
          return (
            <Suspense fallback={<VendorOrderLoading locale={locale} />}>
              <VendorOrderScreen locale={locale} orderNumber={orderNumber} searchParams={searchParams} />
            </Suspense>
          );
        })}
      </Suspense>
    </>
  );
}
