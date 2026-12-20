import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SiteChrome from "@/app/components/global/SiteChrome";
import CreateStoreEntry from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreEntry";
import CreateStoreLoading from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreLoading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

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
// opens, and the page a seller whose store was rejected opens again. Signing
// in is real; the form is still a sample: no store is created and no request
// is sent. "?mock=" opens another state. It sits
// outside the dashboard frame, so it carries the site's header and footer.
export default async function CreateStorePage({ params }: CreateStorePageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <SiteChrome locale={locale} messages={pickMessages(locale, ["createStore"])}>
      <Suspense
        fallback={
          <main id="main" className="flex-1">
            <div className="site-wrap pt-section pb-section">
              <CreateStoreLoading />
            </div>
          </main>
        }
      >
        <CreateStoreEntry locale={locale} />
      </Suspense>
    </SiteChrome>
  );
}
