import { locale as rootLocale } from "next/root-params";
import ProductNotFoundPage from "@/app/components/global/errors/ProductNotFoundPage";
import ErrorFeatured from "@/app/components/website/shared/ErrorFeatured";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

/*
  The page for a product that does not exist, is a draft or is archived
  (build notes 15). A not-found page gets no params, so the locale comes
  from the root segment and the store's name comes from the address.
*/
export default async function ProductNotFound() {
  const value = await rootLocale();
  const locale = hasLocale(value) ? value : defaultLocale;
  const data = await getHomeData();

  return (
    <ProductNotFoundPage
      locale={locale}
      stores={data.stores}
      windows={data.windows}
      featured={
        data.featured.length ? <ErrorFeatured products={data.featured} locale={locale} /> : undefined
      }
    />
  );
}
