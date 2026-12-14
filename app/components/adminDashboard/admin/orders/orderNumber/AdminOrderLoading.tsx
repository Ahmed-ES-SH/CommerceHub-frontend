import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The shapes of the panels under the title. Before the path is read there is no language yet, so no text either. */
export default function AdminOrderLoading({ locale }: { locale?: Locale }) {
  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      {locale && <span className="sr-only">{getTranslations(locale, "adminOrderDetails").loading}</span>}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className={`${block} h-80 md:col-span-2`} />
        <div className={`${block} h-80`} />
        <div className={`${block} h-80`} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className={`${block} h-72`} />
        <div className={`${block} h-72`} />
      </div>
      <div className={`${block} h-96`} />
    </div>
  );
}
