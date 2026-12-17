import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/*
  One column of "Your store in numbers": a kerb line separates it from the
  column before it, above it when stacked and beside it from sm up. At md
  all three columns share one row.
*/
export default function VendorOverviewNumbersColumn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "min-w-0 border-kerb-line py-6 first:pt-0 last:pb-0 md:px-4 md:py-0 md:first:ps-0 md:last:pe-0 xl:px-6",
        className,
      )}
    >
      <div className="flex flex-col gap-6 max-sm:max-w-md">{children}</div>
    </div>
  );
}
