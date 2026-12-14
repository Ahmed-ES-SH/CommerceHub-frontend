import { CircleCheck } from "lucide-react";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Nothing waits: the same dark panel, with a large check (build notes 11). */
export default function AdminStoresQueueEmpty({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminStores").queue;

  return (
    <section
      aria-labelledby="stores-queue-title"
      className="flex items-center gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:flex-col max-sm:items-start max-sm:p-5"
    >
      <CircleCheck className="size-14 flex-none text-marigold" aria-hidden="true" focusable="false" />
      <div className="flex flex-col gap-1.5">
        <h2 id="stores-queue-title" className="text-headline">{t.emptyTitle}</h2>
        <p className="text-ink-haze">{t.emptyText}</p>
      </div>
    </section>
  );
}
