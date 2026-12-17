import { ShoppingBag, Store, Undo2 } from "lucide-react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  "What changes, and what doesn't" (build notes 21): three facts in one row,
  each with its own sign, so the difference never rests on colour alone.
*/
export default function UnsubscribeChanges({ storeName }: { storeName: string }) {
  const t = useTranslation("unsubscribe.changes");

  return (
    <section aria-labelledby="unsubscribe-changes" className="flex flex-col gap-6">
      <h2 id="unsubscribe-changes" className="text-xl font-bold text-night-ink">
        {t.title}
      </h2>

      <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-3">
        <li className="flex items-start gap-3">
          <ShoppingBag aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <div>
            <h3 className="font-semibold text-night-ink">{t.ordersTitle}</h3>
            <p className="text-sm text-dusk-ink">{t.ordersText}</p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <Store aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <div>
            <h3 className="font-semibold text-night-ink">{t.storesTitle}</h3>
            <p className="text-sm text-dusk-ink">{t.storesText}</p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <Undo2 aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <div>
            <h3 className="font-semibold text-night-ink">{t.againTitle}</h3>
            <p className="text-sm text-dusk-ink">
              {richMessage(t.againText, { store: <bdi>{storeName}</bdi> })}
            </p>
          </div>
        </li>
      </ul>
    </section>
  );
}
