import { ShoppingBag, Store, Undo2 } from "lucide-react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  "What changes, and what doesn't" (build notes 21): three panels, each with
  its own sign, so the difference never rests on colour alone.
*/
export default function UnsubscribeChanges({ storeName }: { storeName: string }) {
  const t = useTranslation("unsubscribe.changes");

  return (
    <section aria-labelledby="unsubscribe-changes" className="flex flex-col gap-6">
      <h2 id="unsubscribe-changes" className="text-headline font-bold text-night-ink">
        {t.title}
      </h2>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        <div className="flex flex-col gap-4 rounded-2xl bg-night-ink p-8 text-canvas-white">
          <ShoppingBag aria-hidden="true" className="size-12" />
          <h3 className="font-heading text-[1.45rem] leading-tight font-extrabold">{t.ordersTitle}</h3>
          <p className="leading-relaxed text-ink-haze">{t.ordersText}</p>
        </div>

        <div className="flex flex-col">
          <div className="flex flex-1 flex-col gap-4 rounded-t-2xl border border-b-0 border-kerb-line bg-canvas-white p-8">
            <Store aria-hidden="true" className="size-12 text-night-ink" />
            <h3 className="font-heading text-[1.45rem] leading-tight font-extrabold text-night-ink">
              {t.storesTitle}
            </h3>
            <p className="leading-relaxed text-dusk-ink">{t.storesText}</p>
          </div>
          <div aria-hidden="true" className="h-3 rounded-b-sm bg-night-ink" />
        </div>

        <div className="flex flex-col gap-4 rounded-2xl bg-awning-mist p-8 text-night-ink">
          <Undo2 aria-hidden="true" className="size-12" />
          <h3 className="font-heading text-[1.45rem] leading-tight font-extrabold">{t.againTitle}</h3>
          <p className="leading-relaxed opacity-80">
            {richMessage(t.againText, { store: <bdi>{storeName}</bdi> })}
          </p>
        </div>
      </div>
    </section>
  );
}
