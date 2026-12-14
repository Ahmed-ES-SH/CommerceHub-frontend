import Link from "next/link";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";

type Props = { locale: Locale; state: "open" | "resolved"; currentPage: number; lastPage: number };

export default function AlertsPagination({ locale, state, currentPage, lastPage }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  if (lastPage <= 1) return null;
  return (
    <nav aria-label={t.pagination} className="mt-5 flex justify-between">
      <Link aria-disabled={currentPage === 1} tabIndex={currentPage === 1 ? -1 : undefined} className="min-h-11 rounded-lg border border-ink-mist px-4 py-2 aria-disabled:pointer-events-none aria-disabled:opacity-50" href={routes.admin.alerts(locale, { state, page: currentPage - 1 })}>{t.previous}</Link>
      <span className="self-center tnum">{currentPage} / {lastPage}</span>
      <Link aria-disabled={currentPage === lastPage} tabIndex={currentPage === lastPage ? -1 : undefined} className="min-h-11 rounded-lg border border-ink-mist px-4 py-2 aria-disabled:pointer-events-none aria-disabled:opacity-50" href={routes.admin.alerts(locale, { state, page: currentPage + 1 })}>{t.next}</Link>
    </nav>
  );
}
