import { Mail } from "lucide-react";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import type { Locale } from "@/app/lib/global/locales";

/* The shape of the page with grey rows. The number stays empty, never 0 (build notes 21). */
export default function VendorSubscribersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "subscribers");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56`} />
      <div className="grid gap-6 xl:grid-cols-[7fr_13fr]">
        <div className="h-56 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4">
          <Mail className="size-10" aria-hidden="true" focusable="false" />
        </div>
        <div className={`${block} h-56`} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4">
          {Array.from({ length: LIST_PER_PAGE }, (_, row) => (
            <div key={row} className={`${block} h-9`} />
          ))}
        </div>
        <div className={`${block} h-96`} />
      </div>
    </div>
  );
}
