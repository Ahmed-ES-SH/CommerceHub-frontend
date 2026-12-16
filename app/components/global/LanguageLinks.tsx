"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { saveLocale } from "@/app/helpers/global/saveLocale";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { locales, type Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const LOCALE_PREFIX = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

type LanguageLinksProps = {
  /** The page's path, or null while it is unknown: then the links lead nowhere yet. */
  pathname: string | null;
  /** The page's query without its "?". */
  query?: string;
};

/*
  The links of <LanguageSwitcher>: the page at this path in each language,
  keeping the query and hash (PRD AC: /ar/s/kettle ↔ /en/s/kettle). The query
  is part of the address, so a new tab or a copied link keeps it too. Each
  language is named in its own script. The choice is saved in the "locale"
  cookie that proxy.ts reads for paths without a locale.
*/
export default function LanguageLinks({ pathname, query }: LanguageLinksProps) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslation("common.language");

  // A plain click reads the address bar: only the browser knows the hash, and
  // the query may not have reached the link yet.
  function switchTo(event: MouseEvent<HTMLAnchorElement>, target: Locale, path: string) {
    saveLocale(target);
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const { search, hash } = window.location;
    if (!opensElsewhere && (search || hash)) {
      event.preventDefault();
      router.push(`${path}${search}${hash}`);
    }
  }

  function renderLink(target: Locale) {
    const current = target === locale;
    const look = {
      hrefLang: target,
      "aria-current": current ? ("true" as const) : undefined,
      "aria-label": current ? undefined : formatMessage(t.switchTo, { language: t.in[target] }),
      className: cn(
        "border-b-2 py-1.5 no-underline",
        current ? "border-current" : "border-transparent opacity-80 hover:border-current hover:opacity-100",
      ),
      children: <span lang={target}>{t.names[target]}</span>,
    };
    if (pathname === null) return <a role="link" aria-disabled="true" {...look} />;

    const path = `/${target}${pathname.replace(LOCALE_PREFIX, "")}`;
    return <Link href={query ? `${path}?${query}` : path} onClick={(event) => switchTo(event, target, path)} {...look} />;
  }

  // Below 560px only the other language shows, so the cart keeps its room.
  return (
    <nav aria-label={t.label} className="flex items-center gap-1.5">
      {locales.map((target, index) => (
        <span key={target} className={cn("flex items-center gap-1.5", target === locale && "max-sm:hidden")}>
          {index > 0 && (
            <span aria-hidden="true" className="opacity-50 max-sm:hidden">
              /
            </span>
          )}
          {renderLink(target)}
        </span>
      ))}
    </nav>
  );
}
