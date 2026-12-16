import { notFound } from "next/navigation";
import HomeCartSection from "@/app/components/website/home/HomeCartSection";
import StoreDirectory from "@/app/components/website/shared/StoreDirectory";
import HomeFeatured from "@/app/components/website/home/HomeFeatured";
import HomeHero from "@/app/components/website/home/HomeHero";
import HomeSearchProvider from "@/app/components/website/home/HomeSearchProvider";
import HomeStudio from "@/app/components/website/home/HomeStudio";
import { getCategories } from "@/app/helpers/website/getCategories";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { hasLocale } from "@/app/lib/global/locales";

// Home page (design-drafts/home-draft-6-high-street.html). Its sections live
// in app/components/website/home, one component per file.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const [data, categories] = await Promise.all([getHomeData(), getCategories()]);

  return (
    <main id="main" className="flex-1">
      <HomeSearchProvider data={data}>
        <HomeHero locale={locale} categories={categories} />
        <HomeFeatured />
      </HomeSearchProvider>
      <HomeCartSection />
      <StoreDirectory locale={locale} stores={data.stores} />
      <HomeStudio locale={locale} />
    </main>
  );
}
