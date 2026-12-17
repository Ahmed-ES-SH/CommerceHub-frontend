import type { ReactNode } from "react";

/* One part of "Your store in numbers": a small title above its content. */
export default function VendorOverviewNumbersPart({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="text-[0.95rem] font-semibold text-dusk-ink">{title}</h3>
      {children}
    </div>
  );
}
