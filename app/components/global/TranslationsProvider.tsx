"use client";

import { useContext, useMemo, type ReactNode } from "react";
import { TranslationsContext } from "@/app/hooks/global/useTranslations";
import type { Messages } from "@/app/lib/global/translations";

type TranslationsProviderProps = {
  /** From pickMessages(): only what the client components below read and no provider above passes. */
  messages: Partial<Messages>;
  children: ReactNode;
};

/*
  Gives client components their texts, in the page's language only. The
  root layout passes the namespaces that the areas share, and each area's
  layout adds its own to them, so a shopper never downloads the dashboard
  texts. Pages outside an area's layout add theirs through <SiteChrome>.
*/
export default function TranslationsProvider({ messages, children }: TranslationsProviderProps) {
  const parent = useContext(TranslationsContext);
  const value = useMemo(() => ({ ...parent, ...messages }), [parent, messages]);
  return <TranslationsContext value={value}>{children}</TranslationsContext>;
}
