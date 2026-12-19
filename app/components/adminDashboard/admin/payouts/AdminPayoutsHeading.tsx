import { Info } from "lucide-react";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The title, and the compact strip that says what the page doesn't do. Both stand in every state. */
export default function AdminPayoutsHeading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "payouts");

  return (
    <>
      <DashboardPageHeading title={t.title} description={t.subtitle} />
      <div className="flex items-start gap-2.5 rounded-full border border-kerb-line bg-canvas-white px-4 py-2 text-night-ink max-sm:rounded-2xl">
        <Info className="mt-0.5 size-4 flex-none text-awning-cobalt" aria-hidden="true" focusable="false" />
        <p className="text-[0.9rem] leading-snug">
          <strong className="font-semibold">{t.strip.title}</strong>{" "}
          <span className="text-dusk-ink">{t.strip.text}</span>
        </p>
      </div>
    </>
  );
}
