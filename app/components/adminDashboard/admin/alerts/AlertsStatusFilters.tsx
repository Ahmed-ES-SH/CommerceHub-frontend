import Link from "next/link";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { locale: Locale; state: "open" | "resolved"; openCount: number; resolvedCount: number };

export default function AlertsStatusFilters({ locale, state, openCount, resolvedCount }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <Link aria-current={state === "open" ? "page" : undefined} className={`min-h-11 rounded-full px-5 py-3 ${state === "open" ? "bg-night-ink text-canvas-white" : "border border-ink-mist"}`} href={routes.admin.alerts(locale)}>{t.open} <bdi dir="ltr">{openCount}</bdi></Link>
      <Link aria-current={state === "resolved" ? "page" : undefined} className={`min-h-11 rounded-full px-5 py-3 ${state === "resolved" ? "bg-night-ink text-canvas-white" : "border border-ink-mist"}`} href={routes.admin.alerts(locale, { state: "resolved" })}>{t.resolved} <bdi dir="ltr">{resolvedCount}</bdi></Link>
    </div>
  );
}
