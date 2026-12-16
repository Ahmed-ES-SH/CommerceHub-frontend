import Link from "next/link";
import { cn } from "@/app/lib/global/utils";
import { pillButton } from "@/app/lib/global/pillButton";

type NumberedLabels = {
  variant: "numbered";
  label: string;
  previous: string;
  next: string;
  pageLabel: (page: number) => { text: string; ariaLabel: string };
};

type CompactLabels = {
  variant: "compact";
  label: string;
  previous: string;
  next: string;
  status: string;
};

type ListPaginationProps = {
  current: number;
  last: number;
  hrefFor: (page: number) => string;
  labels: NumberedLabels | CompactLabels;
  /** Replaces the space above, which fits a page of cards: "mt-0" in a dashboard list. */
  className?: string;
};

/** Up to this many pages, every number shows. */
const MAX_PAGES_WITHOUT_GAPS = 7;

/*
  The numbers that show: the first, the last, the current one and its
  neighbours. "gap" stands for the pages left out, and never for one alone,
  because its number takes no more room than the gap.
*/
function pagesToShow(current: number, last: number): (number | "gap")[] {
  const all = Array.from({ length: last }, (_, index) => index + 1);
  if (last <= MAX_PAGES_WITHOUT_GAPS) return all;

  const isKept = (page: number) => page === 1 || page === last || Math.abs(page - current) <= 1;
  return all.flatMap((page): (number | "gap")[] => {
    if (isKept(page) || (isKept(page - 1) && isKept(page + 1))) return [page];
    return isKept(page - 1) ? ["gap"] : [];
  });
}

function renderNumberedPagination({ current, last, hrefFor, labels, className }: ListPaginationProps & { labels: NumberedLabels }) {
  const step = (page: number, label: string) =>
    page < 1 || page > last ? (
      <span aria-disabled="true" className={pillButton({ variant: "line" })}>
        {label}
      </span>
    ) : (
      <Link href={hrefFor(page)} className={pillButton({ variant: "line" })}>
        {label}
      </Link>
    );

  return (
    <nav aria-label={labels.label} className={cn("mt-14 flex flex-wrap items-center gap-2.5", className)}>
      {step(current - 1, labels.previous)}
      <ol className="tnum flex flex-wrap gap-2">
        {pagesToShow(current, last).map((page, index) => {
          if (page === "gap") {
            // Only for the eye: the numbers around it say which pages are left out.
            return (
              <li key={`gap-${index}`} aria-hidden="true" className="self-center px-1 text-dusk-ink">
                …
              </li>
            );
          }
          const pageCopy = labels.pageLabel(page);
          return (
            <li key={page}>
              <Link
                href={hrefFor(page)}
                aria-current={page === current ? "page" : undefined}
                aria-label={pageCopy.ariaLabel}
                className={cn(
                  pillButton({ variant: "line" }),
                  "min-w-[38px] px-3 pointer-coarse:min-w-11",
                  page === current && "bg-night-ink text-canvas-white",
                )}
              >
                {pageCopy.text}
              </Link>
            </li>
          );
        })}
      </ol>
      {step(current + 1, labels.next)}
    </nav>
  );
}

function renderCompactPagination({ current, last, hrefFor, labels, className }: ListPaginationProps & { labels: CompactLabels }) {
  return (
    <nav aria-label={labels.label} className={cn("mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4", className)}>
      <div>
        {current > 1 && (
          <Link href={hrefFor(current - 1)} rel="prev" className={pillButton({ variant: "lineSmall" })}>
            {labels.previous}
          </Link>
        )}
      </div>
      <p className="tnum text-[0.92rem] text-dusk-ink">{labels.status}</p>
      <div className="justify-self-end">
        {current < last && (
          <Link href={hrefFor(current + 1)} rel="next" className={pillButton({ variant: "lineSmall" })}>
            {labels.next}
          </Link>
        )}
      </div>
    </nav>
  );
}

export default function ListPagination(props: ListPaginationProps) {
  if (props.last <= 1) return null;
  return props.labels.variant === "numbered"
    ? renderNumberedPagination({ ...props, labels: props.labels })
    : renderCompactPagination({ ...props, labels: props.labels });
}
