import type { ReactNode } from "react";

/*
  One part of "Your store in numbers": a kerb line separates it from the part
  before it, above it when the parts are stacked and beside it in a row.
*/
export default function VendorOverviewNumbersPart({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 border-kerb-line py-6 not-first:border-t first:pt-0 last:pb-0 xl:px-5 xl:py-0 xl:not-first:border-s xl:not-first:border-t-0 xl:first:ps-0 xl:last:pe-0">
      {/* Stacked parts are wide: the limit keeps a name and its number together. */}
      <div className="flex flex-col gap-3 max-xl:max-w-md">
        <h3 className="text-[0.95rem] font-semibold text-dusk-ink">{title}</h3>
        {children}
      </div>
    </div>
  );
}
