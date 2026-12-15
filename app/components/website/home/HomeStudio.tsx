import HomeMaker from "@/app/components/website/home/HomeMaker";
import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Letter your own front" (DESIGN.md, Studio Band): a full-bleed Night Ink
  band for sellers, with three facts, the marigold "Open a store" and the
  live maker beside it.
*/
export default function HomeStudio({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "home").studio;

  return (
    <section id="studio" aria-labelledby="studio-heading" className="focus-on-dark mt-[120px] bg-night-ink text-canvas-white max-sm:mt-[90px]">
      <div className="site-wrap grid grid-cols-2 items-center gap-14 py-[84px] max-md:grid-cols-1 max-sm:gap-10 max-sm:py-16">
        <div>
          <h2 id="studio-heading" className="text-headline-lg mb-4">
            {t.title}
          </h2>
          <p className="mb-6 max-w-[46ch] text-ink-mist">{t.lede}</p>
          <ul className="mb-[30px] grid gap-2 text-ink-light">
            {Object.values(t.facts).map((fact) => (
              <li
                key={fact}
                className="relative ps-[22px] before:absolute before:start-0 before:top-[0.62em] before:h-0.5 before:w-2.5 before:bg-marigold"
              >
                {fact}
              </li>
            ))}
          </ul>
          <PillLink variant="accent" href={routes.register(locale)}>
            {t.openStore}
          </PillLink>
        </div>
        <HomeMaker />
      </div>
    </section>
  );
}
