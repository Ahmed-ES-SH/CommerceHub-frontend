import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CartProvider from "@/app/components/global/CartProvider";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import CreateStoreScreen from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreScreen";
import { createStorePageData } from "@/app/helpers/dashboard/createStorePageData";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

// The texts the client components of this page read.
const namespaces = ["createStore", "common"] as const;

/*
  The props are written out because the generated route types only know the
  routes of the last run; the page itself reads the locale from them.
*/
type CreateStorePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: CreateStorePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "createStore");
  return { title: t.metaTitle, description: t.metaDescription };
}

// Create store (spec V2, build notes 08): the page a seller without a store
// opens, and the page a seller whose store was rejected opens again. UI
// only: the fields check themselves and the sample helper answers; no store
// is created and no request is sent. "?mock=" opens another state.
export default async function CreateStorePage({ params }: CreateStorePageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const pageData = createStorePageData();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <CartProvider>
        <ToastProvider>
          <CreateStoreScreen locale={locale} pageData={pageData} />
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
