import HomeSearchForm from "@/app/components/website/home/HomeSearchForm";
import HomeTryChips from "@/app/components/website/home/HomeTryChips";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The awning that opens the home page (DESIGN.md, The Awning): cobalt
  stripes ending in scallops that unroll once, the display headline in two
  lines, and the search with its "Try" chips in a 470px column.
*/
export default function HomeAwning({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "home").hero;

  return (
    <div className="awning focus-on-dark z-2 pt-[42px] pb-[38px]">
      <div className="site-wrap grid grid-cols-[minmax(0,1fr)_minmax(0,470px)] items-end gap-x-14 gap-y-7 max-lg:grid-cols-1">
        <h1 id="hero-heading" className="text-display min-w-0">
          <span className="block">{t.titleLine1}</span>
          <span className="block">{t.titleLine2}</span>
        </h1>
        <div>
          <p className="mb-4 max-w-[46ch] text-[1.06rem] text-awning-mist">{t.lede}</p>
          <HomeSearchForm />
          <HomeTryChips />
        </div>
      </div>
    </div>
  );
}
