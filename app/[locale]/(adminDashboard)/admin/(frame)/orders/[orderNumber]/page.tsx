import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminOrderLoading from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderLoading";
import AdminOrderScreen, {
  type AdminOrderSearchParams,
} from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderScreen";
import AdminOrderTitle from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderTitle";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read; the badges and the timeline read "status".
const namespaces = ["adminOrderDetails", "status"] as const;

type AdminOrderPageProps = {
  params: Promise<{ locale: string; orderNumber: string }>;
  searchParams: AdminOrderSearchParams;
};

export async function generateMetadata({ params }: AdminOrderPageProps): Promise<Metadata> {
  const { locale, orderNumber } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "adminOrderDetails");
  return {
    title: formatMessage(t.metaTitle, { number: orderNumber }),
    description: t.metaDescription,
  };
}

/*
  D6 Order details (build notes 12): the alert that needs a person, the
  items, where the money is, what happened and "Cancel and refund". The
  number in the path is only known when the page is asked for, so Next.js
  needs params read inside Suspense. From then on the title stands while the
  order loads.
*/
export default function AdminOrderPage({ params, searchParams }: AdminOrderPageProps) {
  return (
    <Suspense fallback={<AdminOrderLoading />}>
      {params.then(({ locale, orderNumber }) => {
        if (!hasLocale(locale)) notFound();
        return (
          <TranslationsProvider messages={pickMessages(locale, namespaces)}>
            <Suspense
              fallback={
                <>
                  <AdminOrderTitle locale={locale} orderNumber={orderNumber} />
                  <AdminOrderLoading locale={locale} />
                </>
              }
            >
              <AdminOrderScreen locale={locale} orderNumber={orderNumber} searchParams={searchParams} />
            </Suspense>
          </TranslationsProvider>
        );
      })}
    </Suspense>
  );
}
