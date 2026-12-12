import Link from "next/link";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { pillButton } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/website/routes";

type SearchPaginationProps = { locale: Locale; term: string; current: number; last: number };

/*
  Page links under the grid: Night Ink line pills (DESIGN.md, Buttons), the
  current page filled. Each page is its own URL and lands on the grid.
*/
export default function SearchPagination({ locale, term, current, last }: SearchPaginationProps) {
  if (last <= 1) return null;
  const t = getTranslations(locale, "search").pagination;
  const href = (page: number) => `${routes.search(locale, term, page)}#results`;
  const pages = Array.from({ length: last }, (_, index) => index + 1);
  const step = (page: number, label: string) =>
    page < 1 || page > last ? (
      <span aria-disabled="true" className={pillButton({ variant: "line" })}>
        {label}
      </span>
    ) : (
      <Link href={href(page)} className={pillButton({ variant: "line" })}>
        {label}
      </Link>
    );

  return (
    <nav aria-label={t.label} className="mt-14 flex flex-wrap items-center gap-2.5">
      {step(current - 1, t.previous)}
      <ol className="tnum flex flex-wrap gap-2">
        {pages.map((page) => (
          <li key={page}>
            <Link
              href={href(page)}
              aria-current={page === current ? "page" : undefined}
              aria-label={formatMessage(t.page, { page: formatNumber(page, locale) })}
              className={cn(
                pillButton({ variant: "line" }),
                "min-w-[38px] px-3",
                page === current && "bg-night-ink text-canvas-white",
              )}
            >
              {formatNumber(page, locale)}
            </Link>
          </li>
        ))}
      </ol>
      {step(current + 1, t.next)}
    </nav>
  );
}
