import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/*
  A balance panel that folds into a closed <details> on phones and stands
  open from md (the same pattern as the coupon checkout preview). It sits
  inside a shared bordered box, so it draws no border of its own. Only one
  copy is visible, so a screen reader hears the content once. The summary's
  focus outline turns inward so the box's overflow clip does not cut it.
*/
export default function VendorBalanceFold({
  id,
  heading,
  summaryLabel,
  summaryValue,
  children,
  className,
}: {
  /** The desktop heading's id, for the region's name. */
  id: string;
  /** The desktop panel header, title included. */
  heading: ReactNode;
  /** The start of the phone summary: "Your balance". */
  summaryLabel: string;
  /** The amount after the phone summary label. */
  summaryValue: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <>
      <section
        aria-labelledby={id}
        className={cn("hidden flex-col gap-4 bg-canvas-white p-5 md:flex", className)}
      >
        {heading}
        {children}
      </section>
      <details className={cn("group bg-canvas-white md:hidden", className)}>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 text-[0.95rem] font-bold text-night-ink focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-awning-cobalt [&::-webkit-details-marker]:hidden">
          <span>{summaryLabel}</span>
          <span className="flex items-center gap-2">
            {summaryValue}
            <ChevronDown
              className="size-4 shrink-0 text-dusk-ink transition-transform group-open:rotate-180"
              aria-hidden="true"
              focusable="false"
            />
          </span>
        </summary>
        <div className="flex flex-col gap-4 px-4 pb-5">{children}</div>
      </details>
    </>
  );
}
