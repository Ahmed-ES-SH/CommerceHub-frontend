import { CircleAlert } from "lucide-react";
import Link from "next/link";
import { cn } from "@/app/lib/global/utils";

export type ListFilterPill = {
  key: string;
  label: string;
  /** The count, already formatted for the language. */
  count: string;
  href: string;
  current: boolean;
  /** Shows an alert icon and error text when the pill is not selected. */
  alert?: boolean;
};

/*
  The filter pills of a dashboard list, with how many items each holds. They
  are links, so a filter is an address that can be shared. The row scrolls on
  its own on a phone, edge to edge in the frame's gutter; the page never does.
*/
export default function ListFilterPills({
  label,
  items,
}: {
  /** The row's name for assistive tech. */
  label: string;
  items: ListFilterPill[];
}) {
  return (
    <nav
      aria-label={label}
      className="-mx-1 min-w-0 overflow-x-auto px-1 py-1 max-sm:-mx-6 max-sm:px-6"
    >
      <ul className="flex w-max gap-2">
        {items.map((item) => (
          <li key={item.key}>
            <Link
              href={item.href}
              scroll={false}
              aria-current={item.current ? "page" : undefined}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-[0.9rem] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt pointer-coarse:h-11",
                item.current
                  ? "border-night-ink bg-night-ink text-canvas-white"
                  : "border-kerb-line text-night-ink hover:border-night-ink",
                item.alert && !item.current && "text-error-brick",
              )}
            >
              {item.alert && (
                <CircleAlert className="size-4 flex-none" aria-hidden="true" focusable="false" />
              )}
              <span>{item.label}</span>
              <span className="tnum">{item.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
