import { CircleCheck } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Nothing waits: the same dark panel, with a small quiet check. */
export default function AdminOverviewWaitingEmpty({ locale, scenario }: { locale: Locale; scenario: string }) {
  const t = getTranslations(locale, "adminOverview").waiting;

  return (
    <section
      aria-labelledby="overview-waiting-title"
      className="focus-on-dark flex flex-col items-start gap-4 rounded-[14px] bg-night-ink p-5 text-canvas-white max-sm:p-4"
    >
      <CircleCheck className="size-7 text-marigold" aria-hidden="true" focusable="false" />
      <div className="flex flex-col gap-1">
        <h2 id="overview-waiting-title" className="text-[1.15rem] leading-tight font-bold wrap-anywhere">
          {t.emptyTitle}
        </h2>
        <p className="text-[0.92rem] text-ink-haze">{t.emptyText}</p>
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
