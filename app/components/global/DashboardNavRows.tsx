"use client";

import Link from "next/link";
import type { DashboardNavItem } from "@/app/components/global/DashboardFrame";
import { cn } from "@/app/lib/global/utils";

/*
  Whether a row is the page that is open. A row stays current on the pages
  under it, so "Products" is current on a product, and on the other pages it
  names; the dashboard's own page is current only on itself.
*/
function isCurrent(pathname: string, item: DashboardNavItem): boolean {
  if (pathname === item.href || item.alsoCurrentOn?.includes(pathname)) return true;
  if (item.exact) return false;
  return pathname.startsWith(`${item.href}/`);
}

/*
  The rows of the dashboard's navigation. The row of the page that is open
  carries aria-current, and it is raised and in bold, so it never depends on
  colour alone.
*/
export default function DashboardNavRows({
  items,
  label,
  pathname,
}: {
  items: DashboardNavItem[];
  /** The name of the navigation, for screen readers. */
  label: string;
  /** The path of the page that is open; empty until it is known. */
  pathname: string;
}) {
  return (
    <nav aria-label={label} className="flex flex-col gap-1.5">
      {items.map((item) => {
        const current = isCurrent(pathname, item);
        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={current ? "page" : undefined}
            aria-label={item.countLabel}
            className={cn(
              "inline-flex min-h-11 items-center gap-3 rounded-full px-4 text-[0.95rem] no-underline transition-colors duration-150",
              current
                ? "bg-ink-raised font-bold text-canvas-white"
                : "font-semibold text-ink-light hover:bg-ink-raised/60 hover:text-canvas-white",
            )}
          >
            <span
              className={cn(
                "flex size-5 flex-none items-center justify-center",
                current && "text-marigold",
              )}
            >
              {item.icon}
            </span>
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className="tnum ms-auto flex h-5 min-w-5 flex-none items-center justify-center rounded-full bg-canvas-white px-1.5 text-[0.72rem] font-bold text-night-ink"
              >
                {item.count > 99 ? "99+" : item.count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
