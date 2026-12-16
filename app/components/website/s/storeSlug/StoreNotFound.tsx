import NotFoundPage from "@/app/components/global/errors/NotFoundPage";
import ErrorFeatured from "@/app/components/website/shared/ErrorFeatured";
import ErrorStreet from "@/app/components/website/shared/ErrorStreet";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  No store at this slug (build notes 15). The words are the store's own
  (storefront.notFound) and the page is the one every unknown address
  shows, so the street and the dark panel stand here too.
*/
export default async function StoreNotFound({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "storefront").notFound;
  const errorPages = getTranslations(locale, "errorPages");
  const data = await getHomeData();

  return (
    <NotFoundPage
      locale={locale}
      heading={t.title}
      body={t.body}
      action={{ label: t.home, href: routes.home(locale) }}
      street={
        <ErrorStreet
          stores={data.stores}
          windows={data.windows}
          empty="empty"
          emptyLabel={errorPages.storeNotFound.emptyLabel}
        />
      }
      featured={data.featured.length ? <ErrorFeatured products={data.featured} locale={locale} /> : undefined}
    />
  );
}
