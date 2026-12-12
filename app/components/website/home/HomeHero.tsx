import HomeAwning from "@/app/components/website/home/HomeAwning";
import HomeStreet from "@/app/components/website/home/HomeStreet";
import type { Locale } from "@/app/lib/global/locales";

// The hero: the awning, then the street of shopfronts under it.
export default function HomeHero({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="hero-heading">
      <HomeAwning locale={locale} />
      <HomeStreet />
    </section>
  );
}
