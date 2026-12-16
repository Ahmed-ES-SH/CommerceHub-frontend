import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

type DashboardListFrameProps = {
  /** The list's name for screen readers. Leave it out when a heading says it. */
  label?: string;
  /** The filters and the search, in one wrapping row above the rule. */
  toolbar?: ReactNode;
  /** The table, or the list that stands for it on small screens. */
  children: ReactNode;
  /** <ListPagination className="mt-0" />: the frame sets the space above it. */
  pagination?: ReactNode;
  className?: string;
};

/*
  The one look of every dashboard list: straight on the pavement, under a 2px
  Night Ink rule, with no card and no header fill. A table wider than the page
  scrolls here, never the page. The scroller reaches 6px past the rule on both
  sides, so it doesn't cut the focus ring of a link at the edge.
*/
export default function DashboardListFrame({
  label,
  toolbar,
  children,
  pagination,
  className,
}: DashboardListFrameProps) {
  return (
    <section aria-label={label} className={cn("flex min-w-0 flex-col", className)}>
      <div className="flex flex-wrap items-center gap-2.5 pb-4 empty:hidden">{toolbar}</div>
      <div className="border-t-2 border-night-ink">
        <div className="relative -mx-1.5 overflow-x-auto px-1.5">{children}</div>
      </div>
      <div className="pt-4 empty:hidden">{pagination}</div>
    </section>
  );
}
