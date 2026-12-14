"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { saveLocale } from "@/app/helpers/global/saveLocale";
import { saveAccountLanguage } from "@/app/helpers/dashboard/saveAccountLanguage";
import {
  rememberLanguageNotice,
  takeLanguageNotice,
} from "@/app/helpers/dashboard/languageNotice";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Choosing a language works at once, without a button (build notes 17): the
  cookie and the account keep the choice, and the same page opens in the new
  language. When the other panels hold text that is not saved, the person is
  asked first. A failure to update the account never stops the page changing.
*/
export default function useAccountLanguage(locale: Locale, scenario: string, dirty: boolean) {
  const t = useTranslation("account.language");
  const { showToast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const [asking, setAsking] = useState<Locale | null>(null);
  const [busy, setBusy] = useState(false);

  // The message of the change that brought the person here, in this language.
  useEffect(() => {
    const notice = takeLanguageNotice();
    if (notice) showToast(notice === "saved" ? t.changedTo[locale] : t.saveFailed, null);
  }, [locale, pathname, showToast, t]);

  async function apply(next: Locale) {
    setBusy(true);
    setAsking(null);
    saveLocale(next);
    const answer = await saveAccountLanguage(next, scenario);
    rememberLanguageNotice(answer.ok ? "saved" : "accountBehind");
    const { search, hash } = window.location;
    router.push(`${routes.account(next)}${search}${hash}`);
    setBusy(false);
  }

  function choose(next: Locale) {
    if (next === locale || busy) return;
    if (dirty) setAsking(next);
    else void apply(next);
  }

  return {
    busy,
    choose,
    asking: asking !== null,
    closeAsking: (open: boolean) => {
      if (!open) setAsking(null);
    },
    confirmAsking: () => {
      if (asking) void apply(asking);
    },
  };
}
