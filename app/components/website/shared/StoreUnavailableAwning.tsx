import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type StoreUnavailableAwningProps = {
  locale: Locale;
  /** The suspended store. */
  name: string;
};

/*
  The awning of the Store unavailable page (build notes 15): the store's
  name in the headline, one line under it and the way to the directory. The
  awning belongs to the platform, so the store's own colors stay away.
*/
export default function StoreUnavailableAwning({ locale, name }: StoreUnavailableAwningProps) {
  const t = getTranslations(locale, "errorPages").storeUnavailable;

  return (
    <section className="awning focus-on-dark z-2 pt-[42px] pb-[38px]">
      <div className="site-wrap flex flex-col items-start gap-4">
        <h1 className="text-display">{richMessage(t.title, { store: <bdi>{name}</bdi> })}</h1>
        <p className="max-w-[54ch] text-[1.15rem] text-awning-mist">{t.body}</p>
        <PillLink variant="accent" href={routes.stores(locale)} className="w-auto max-sm:w-full">
          {t.seeEveryStore}
        </PillLink>
      </div>
    </section>
  );
}
