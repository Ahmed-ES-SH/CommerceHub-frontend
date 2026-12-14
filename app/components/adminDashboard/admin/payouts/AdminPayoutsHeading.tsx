import { Info } from "lucide-react";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The title, and the strip that says what the page doesn't do. Both stand in every state. */
export default function AdminPayoutsHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "payouts");

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-display text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
      </div>
      <div className="flex items-center gap-4 rounded-2xl bg-awning-mist px-6 py-4 text-night-ink max-sm:px-4">
        <span
          aria-hidden="true"
          className="grid size-11 flex-none place-items-center rounded-full bg-night-ink text-canvas-white"
        >
          <Info className="size-6" aria-hidden="true" focusable="false" />
        </span>
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <strong className="font-heading text-[1.15rem] font-extrabold">{t.strip.title}</strong>
          <span>{t.strip.text}</span>
        </p>
      </div>
    </>
  );
}
