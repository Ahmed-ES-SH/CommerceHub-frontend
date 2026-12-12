import { notFound } from "next/navigation";
import HomeCartSection from "@/app/components/website/home/HomeCartSection";
import StoreDirectory from "@/app/components/website/shared/StoreDirectory";
import HomeFeatured from "@/app/components/website/home/HomeFeatured";
import HomeHero from "@/app/components/website/home/HomeHero";
import HomeSearchProvider from "@/app/components/website/home/HomeSearchProvider";
import HomeStudio from "@/app/components/website/home/HomeStudio";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { hasLocale } from "@/app/lib/global/locales";

// Home page (design-drafts/home-draft-6-high-street.html). Its sections live
// in app/components/website/home, one component per file.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const data = await getHomeData();

  return (
    <main id="main" className="flex-1">
      <HomeSearchProvider data={data}>
        <HomeHero locale={locale} />
        <HomeFeatured />
      </HomeSearchProvider>
      <HomeCartSection locale={locale} />
      <StoreDirectory locale={locale} stores={data.stores} />
      <HomeStudio locale={locale} />
    </main>
  );
}
