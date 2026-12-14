import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Build notes 18: no orders yet. One empty shop window, with the way to the
  store directory in its pane. The pane has no glass reflection, because
  white streaks don't show on white.
*/
export default function MyOrdersEmpty({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "myOrders").empty;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div aria-hidden="true" className="h-10 rounded-t-2xl bg-pavement-deep" />
      <div className="border-x-[12px] border-pavement-deep bg-canvas-white px-5 py-9 text-center sm:px-10 sm:py-12">
        <div className="mx-auto flex max-w-prose flex-col items-center gap-3">
          <h2 className="text-headline text-night-ink">{t.title}</h2>
          <p className="text-dusk-ink">{t.body}</p>
          <PillLink variant="accent" href={routes.stores(locale)} className="mt-4">
            {t.findStore}
          </PillLink>
        </div>
      </div>
      <div className="kerb -ms-1.5 w-[calc(100%+12px)]" aria-hidden="true" />
    </div>
  );
}
