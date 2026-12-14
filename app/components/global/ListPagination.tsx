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
};

function renderNumberedPagination({ current, last, hrefFor, labels }: ListPaginationProps & { labels: NumberedLabels }) {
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
    <nav aria-label={labels.label} className="mt-14 flex flex-wrap items-center gap-2.5">
      {step(current - 1, labels.previous)}
      <ol className="tnum flex flex-wrap gap-2">
        {Array.from({ length: last }, (_, index) => index + 1).map((page) => {
          const pageCopy = labels.pageLabel(page);
          return (
            <li key={page}>
              <Link
                href={hrefFor(page)}
                aria-current={page === current ? "page" : undefined}
                aria-label={pageCopy.ariaLabel}
                className={cn(
                  pillButton({ variant: "line" }),
                  "min-w-[38px] px-3",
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

function renderCompactPagination({ current, last, hrefFor, labels }: ListPaginationProps & { labels: CompactLabels }) {
  return (
    <nav aria-label={labels.label} className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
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
