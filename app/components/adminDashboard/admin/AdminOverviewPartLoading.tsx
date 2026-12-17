import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminOverviewPart } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const block = "rounded-[14px] bg-pavement-deep motion-safe:animate-pulse";

/* The shape of a part while it loads, so the page does not jump when the numbers arrive. */
export default function AdminOverviewPartLoading({ locale, part }: { locale: Locale; part: AdminOverviewPart }) {
  const t = getTranslations(locale, "adminOverview").loading;

  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">{t[part]}</span>
      {part === "sales" ? (
        <div className="flex flex-col gap-5">
          <div className={cn(block, "h-32")} />
          <div className={cn(block, "h-52")} />
        </div>
      ) : (
        <div className={cn(block, part === "waiting" ? "h-64" : part === "alerts" ? "h-56" : "h-80")} />
      )}
    </div>
  );
}
