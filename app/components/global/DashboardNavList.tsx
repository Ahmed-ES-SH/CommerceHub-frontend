"use client";

import { Suspense } from "react";
import type { DashboardNavItem } from "@/app/components/global/DashboardFrame";
import DashboardNavRows from "@/app/components/global/DashboardNavRows";
import PathnameReader from "@/app/components/global/PathnameReader";

type DashboardNavListProps = {
  items: DashboardNavItem[];
  /** The name of the navigation, for screen readers. */
  label: string;
};

/*
  The dashboard's navigation. Until the page's path is known, every row
  stands and none is marked as current.
*/
export default function DashboardNavList({ items, label }: DashboardNavListProps) {
  return (
    <Suspense fallback={<DashboardNavRows items={items} label={label} pathname="" />}>
      <PathnameReader>
        {(pathname) => <DashboardNavRows items={items} label={label} pathname={pathname} />}
      </PathnameReader>
    </Suspense>
  );
}
