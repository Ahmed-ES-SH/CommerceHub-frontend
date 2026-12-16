"use client";

import { ChevronDown, ChevronsUpDown, ChevronUp, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

export type SortDirection = "asc" | "desc" | "none";

type ColumnAlign = "start" | "center" | "end";

type SortableColumnHeaderProps = {
  /** The column's name. */
  label: string;
  /** The address that sorts the list when this header is pressed. */
  href: string;
  /** How the list is sorted by this column now. */
  direction: SortDirection;
  /** The order `href` gives; by default ascending first, then the other way round. */
  next?: Exclude<SortDirection, "none">;
  align?: ColumnAlign;
  /** The header cell's own classes: padding, width, hiding on small screens. */
  className?: string;
};

const SORT_META: Record<SortDirection, { aria: "ascending" | "descending" | "none"; icon: LucideIcon }> = {
  asc: { aria: "ascending", icon: ChevronUp },
  desc: { aria: "descending", icon: ChevronDown },
  none: { aria: "none", icon: ChevronsUpDown },
};

const ALIGN_CLASS: Record<ColumnAlign, string> = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};

/*
  A column header that sorts the list through the address, so the server can
  sort it. What pressing it does is the link's description and not part of
  its name, because screen readers repeat a header's name on every cell.
*/
export default function SortableColumnHeader({
  label,
  href,
  direction,
  next = direction === "asc" ? "desc" : "asc",
  align = "start",
  className,
}: SortableColumnHeaderProps) {
  const t = useTranslation("common.sort");
  const hintId = useId();
  const { aria, icon: Icon } = SORT_META[direction];
  const sorted = direction !== "none";

  return (
    <th
      scope="col"
      aria-sort={aria}
      className={cn(
        "px-3 text-[0.88rem] font-semibold whitespace-nowrap",
        ALIGN_CLASS[align],
        sorted ? "text-night-ink" : "text-dusk-ink",
        className,
      )}
    >
      <Link
        href={href}
        scroll={false}
        aria-describedby={hintId}
        className={cn(
          "inline-flex min-h-9 items-center gap-1 no-underline transition-colors duration-150 hover:text-night-ink pointer-coarse:min-h-11",
          // The name stays flush with the column's numbers.
          align === "end" && "flex-row-reverse",
        )}
      >
        {label}
        <Icon className={cn("size-3.5 flex-none", !sorted && "opacity-60")} aria-hidden="true" focusable="false" />
      </Link>
      <span id={hintId} hidden>
        {t[next]}
      </span>
    </th>
  );
}
