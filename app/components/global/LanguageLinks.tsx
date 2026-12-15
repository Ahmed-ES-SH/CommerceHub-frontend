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

/*
  The links of <LanguageSwitcher>: the page at this path in each language,
  keeping the query and hash (PRD AC: /ar/s/kettle ↔ /en/s/kettle). Each
  language is named in its own script. The choice is saved in the "locale"
  cookie that proxy.ts reads for paths without a locale.
*/
export default function LanguageLinks({ pathname }: { pathname: string }) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslation("common.language");
  const rest = pathname.replace(LOCALE_PREFIX, "");

  function switchTo(event: MouseEvent<HTMLAnchorElement>, target: Locale, href: string) {
    saveLocale(target);
    const { search, hash } = window.location;
    if (search || hash) {
      event.preventDefault();
      router.push(`${href}${search}${hash}`);
    }
  }

  // Below 560px only the other language shows, so the cart keeps its room.
  return (
    <nav aria-label={t.label} className="flex items-center gap-1.5">
      {locales.map((target, index) => {
        const href = `/${target}${rest}`;
        const current = target === locale;
        return (
          <span key={target} className={cn("flex items-center gap-1.5", current && "max-sm:hidden")}>
            {index > 0 && (
              <span aria-hidden="true" className="opacity-50 max-sm:hidden">
                /
              </span>
            )}
            <Link
              href={href}
              hrefLang={target}
              aria-current={current ? "true" : undefined}
              aria-label={current ? undefined : formatMessage(t.switchTo, { language: t.in[target] })}
              onClick={(event) => switchTo(event, target, href)}
              className={cn(
                "border-b-2 py-1.5 no-underline",
                current ? "border-canvas-white" : "border-transparent opacity-80 hover:border-canvas-white hover:opacity-100",
              )}
            >
              <span lang={target}>{t.names[target]}</span>
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
