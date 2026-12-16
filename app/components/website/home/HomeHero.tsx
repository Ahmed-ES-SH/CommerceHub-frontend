import HomeAwning from "@/app/components/website/home/HomeAwning";
import HomeCategories from "@/app/components/website/home/HomeCategories";
import HomeStreet from "@/app/components/website/home/HomeStreet";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type HomeHeroProps = { locale: Locale; categories: CategoryRef[] };

// The hero: the awning, the street of shopfronts under it, then the categories.
export default function HomeHero({ locale, categories }: HomeHeroProps) {
  return (
    <section aria-labelledby="hero-heading">
      <HomeAwning locale={locale} />
      <HomeStreet />
      {categories.length > 0 && <HomeCategories locale={locale} categories={categories} />}
    </section>
  );
}
