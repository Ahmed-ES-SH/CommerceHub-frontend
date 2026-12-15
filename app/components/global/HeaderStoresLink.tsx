"use client";

import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import PathnameReader from "@/app/components/global/PathnameReader";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type HeaderStoresLinkProps = { locale: Locale; className: string; children: ReactNode };

/* "Stores" in the header, marked as the current page on the stores page. */
export default function HeaderStoresLink({ locale, className, children }: HeaderStoresLinkProps) {
  const href = routes.stores(locale);

  function link(current: boolean) {
    return (
      <Link href={href} aria-current={current ? "page" : undefined} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <Suspense fallback={link(false)}>
      <PathnameReader>{(pathname) => link(pathname === href)}</PathnameReader>
    </Suspense>
  );
}
