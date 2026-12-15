import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminOverviewPart } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The shape of a part while it loads, so the page does not jump when the numbers arrive. */
export default function AdminOverviewPartLoading({ locale, part }: { locale: Locale; part: AdminOverviewPart }) {
  const t = getTranslations(locale, "adminOverview").loading;

  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">{t[part]}</span>
      {part === "sales" ? (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className={cn(block, "h-56 xl:col-span-2")} />
            <div className={cn(block, "h-56")} />
          </div>
          <div className={cn(block, "h-64")} />
        </div>
      ) : (
        <div className={cn(block, "h-[26rem]")} />
      )}
    </div>
  );
}
