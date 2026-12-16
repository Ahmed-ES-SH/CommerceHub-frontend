import { locale as rootLocale } from "next/root-params";
import NotFoundAddressPage from "@/app/components/global/errors/NotFoundAddressPage";
import ErrorFeatured from "@/app/components/website/shared/ErrorFeatured";
import ErrorStreet from "@/app/components/website/shared/ErrorStreet";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

// The page for an address that matches nothing (research R7). not-found gets
// no params, so the locale comes from the root segment.
export default async function WebsiteNotFound() {
  const value = await rootLocale();
  const locale = hasLocale(value) ? value : defaultLocale;
  const t = getTranslations(locale, "errorPages");
  const data = await getHomeData();

  return (
    <NotFoundAddressPage
      locale={locale}
      street={<ErrorStreet stores={data.stores} windows={data.windows} empty="empty" emptyLabel={t.notFound.emptyLabel} />}
      featured={data.featured.length ? <ErrorFeatured products={data.featured} locale={locale} /> : undefined}
    />
  );
}
