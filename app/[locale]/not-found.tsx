import { locale as rootLocale } from "next/root-params";
import SiteChrome from "@/app/components/global/SiteChrome";
import NotFoundAddressPage from "@/app/components/global/errors/NotFoundAddressPage";
import ErrorFeatured from "@/app/components/website/shared/ErrorFeatured";
import ErrorStreet from "@/app/components/website/shared/ErrorStreet";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

// Page not found for the routes outside the website group (research R7). It
// replaces their layouts, so it brings the site's header and footer itself.
export default async function RootNotFound() {
  const value = await rootLocale();
  const locale = hasLocale(value) ? value : defaultLocale;
  const t = getTranslations(locale, "errorPages");
  const data = await getHomeData();

  return (
    <SiteChrome locale={locale} messages={pickMessages(locale, ["common", "errorPages", "street"])}>
      <NotFoundAddressPage
        locale={locale}
        street={<ErrorStreet stores={data.stores} windows={data.windows} empty="empty" emptyLabel={t.notFound.emptyLabel} />}
        featured={data.featured.length ? <ErrorFeatured products={data.featured} locale={locale} /> : undefined}
      />
    </SiteChrome>
  );
}
