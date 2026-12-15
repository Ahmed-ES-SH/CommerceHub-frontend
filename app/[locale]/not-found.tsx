import { locale as rootLocale } from "next/root-params";
import CartProvider from "@/app/components/global/CartProvider";
import HomeHasFeaturedProvider from "@/app/components/global/HomeHasFeaturedProvider";
import SiteFooter from "@/app/components/global/SiteFooter";
import SiteHeader from "@/app/components/global/SiteHeader";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import NotFoundAddressPage from "@/app/components/global/errors/NotFoundAddressPage";
import ErrorFeatured from "@/app/components/website/shared/ErrorFeatured";
import ErrorStreet from "@/app/components/website/shared/ErrorStreet";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

// The dashboards' own page not found (research R7): the same page with its
// own header and footer, because the website's layout does not reach these
// routes.
export default async function RootNotFound() {
  const value = await rootLocale();
  const locale = hasLocale(value) ? value : defaultLocale;
  const t = getTranslations(locale, "errorPages");
  const data = await getHomeData();

  return (
    <TranslationsProvider messages={pickMessages(locale, ["common", "errorPages"])}>
      <CartProvider>
        <ToastProvider>
          <HomeHasFeaturedProvider hasFeatured={data.featured.length > 0}>
            <SiteHeader locale={locale} />
          </HomeHasFeaturedProvider>
          <NotFoundAddressPage
            locale={locale}
            street={<ErrorStreet stores={data.stores} empty="empty" emptyLabel={t.notFound.emptyLabel} />}
            featured={data.featured.length ? <ErrorFeatured products={data.featured} locale={locale} /> : undefined}
          />
          <SiteFooter locale={locale} />
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
