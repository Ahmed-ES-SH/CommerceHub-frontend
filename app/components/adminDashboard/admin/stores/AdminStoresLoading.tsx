import AdminStoresHeading from "@/app/components/adminDashboard/admin/stores/AdminStoresHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-[14px] bg-pavement-deep motion-safe:animate-pulse";

/*
  While a part loads, its shape is already there, so the page does not jump
  when the stores arrive. "all" also stands in for the title, which is known
  before any data.
*/
export default function AdminStoresLoading({
  locale,
  part,
}: {
  locale: Locale;
  part: "all" | "queue" | "list";
}) {
  const t = getTranslations(locale, "adminStores");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      {part === "all" && <AdminStoresHeading locale={locale} />}
      {part !== "list" && <div className={`${block} h-52`} />}
      {part !== "queue" && <div className={`${block} h-80`} />}
    </div>
  );
}
