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
    <section id="studio" aria-labelledby="studio-heading" className="focus-on-dark mt-section bg-night-ink text-canvas-white">
      <div className="site-wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-14 py-10 max-md:grid-cols-1 max-md:gap-10 max-md:py-section">
        <div>
          <h2 id="studio-heading" className="scroll-stock text-headline-lg mb-3">
            {t.title}
          </h2>
          <p className="mb-3.5 max-w-[54ch] text-ink-mist">{t.lede}</p>
          <ul className="mb-4 grid gap-1 leading-snug text-ink-light">
            {Object.values(t.facts).map((fact) => (
              <li
                key={fact}
                className="scroll-stock relative ps-[22px] before:absolute before:start-0 before:top-[0.6em] before:h-0.5 before:w-2.5 before:bg-marigold"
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
