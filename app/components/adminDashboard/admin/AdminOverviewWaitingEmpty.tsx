import { CircleCheck } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Nothing waits: the same dark panel at about its usual height, with a large check. */
export default function AdminOverviewWaitingEmpty({ locale, scenario }: { locale: Locale; scenario: string }) {
  const t = getTranslations(locale, "adminOverview").waiting;

  return (
    <section
      aria-labelledby="overview-waiting-title"
      className="focus-on-dark flex flex-col items-start justify-center gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4 md:min-h-[26rem]"
    >
      <CircleCheck className="size-20 text-marigold" aria-hidden="true" focusable="false" />
      <div className="flex flex-col gap-1.5">
        <h2 id="overview-waiting-title" className="font-heading text-[1.45rem] leading-tight font-extrabold">
          {t.emptyTitle}
        </h2>
        <p className="text-ink-haze">{t.emptyText}</p>
      </div>
      <PillLink
        href={storesHref(locale, {}, scenario)}
        className="min-h-11 border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink"
      >
        {t.seeAll}
      </PillLink>
    </section>
  );
}
