import HomeBags from "@/app/components/website/home/HomeBags";
import SectionHead from "@/app/components/website/shared/SectionHead";
import HomeSteps from "@/app/components/website/home/HomeSteps";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

// "Your cart, packed by store": the three steps beside the shopper's live bags.
export default function HomeCartSection({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "home").cart;

  return (
    <section id="cart" aria-labelledby="cart-heading" className="pt-28 max-sm:pt-21">
      <div className="site-wrap grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-end gap-16 max-lg:grid-cols-1 max-lg:gap-11">
        <div>
          <SectionHead id="cart-heading" title={t.title} lede={t.lede} />
          <HomeSteps locale={locale} />
        </div>
        <HomeBags />
      </div>
    </section>
  );
}
