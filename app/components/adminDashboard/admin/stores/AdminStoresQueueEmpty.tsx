import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Nothing waits: one quiet line, and the section stays. */
export default function AdminStoresQueueEmpty({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminStores").queue;

  return (
    <section aria-labelledby="stores-queue-title" className="border-t-2 border-night-ink pt-4">
      <h2 id="stores-queue-title" className="sr-only">
        {t.title}
      </h2>
      <p className="text-[0.92rem] text-dusk-ink">
        <span className="font-semibold text-night-ink">{t.emptyTitle}.</span> {t.emptyText}
      </p>
    </section>
  );
}
