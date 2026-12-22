import SectionHead from "@/app/components/website/shared/SectionHead";
import HomeWalkFront from "@/app/components/website/home/HomeWalkFront";
import HomeWalkStage from "@/app/components/website/home/HomeWalkStage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The home page walks past this many stores; "See all stores" lists the rest. */
const STORES_ON_HOME = 8;

type HomeStoreWalkProps = { locale: Locale; stores: StoreCard[] };

/*
  "Every front on the street" on the home page (DESIGN.md, Store Walk): the
  stores as full shopfronts on one kerb, which the page scroll walks past.
  The /stores page keeps the directory rows.
*/
export default function HomeStoreWalk({ locale, stores }: HomeStoreWalkProps) {
  const t = getTranslations(locale, "directory").home;
  const shown = stores.slice(0, STORES_ON_HOME);
  if (!shown.length) return null;

  const head = (
    <SectionHead
      id="stores-heading"
      title={t.title}
      lede={t.lede}
      link={{ href: routes.stores(locale), label: t.seeAll }}
      rail
    />
  );

  return (
    <HomeWalkStage count={shown.length} labelledBy="stores-heading" head={head}>
      {shown.map((store, index) => (
        <HomeWalkFront key={store.slug} locale={locale} store={store} index={index} />
      ))}
    </HomeWalkStage>
  );
}
