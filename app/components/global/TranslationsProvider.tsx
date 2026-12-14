"use client";

import { useContext, useMemo, type ReactNode } from "react";
import { TranslationsContext } from "@/app/hooks/global/useTranslations";
import type { Messages } from "@/app/lib/global/translations";

type TranslationsProviderProps = {
  /** From pickMessages(): only what the client components below read. */
  messages: Partial<Messages>;
  children: ReactNode;
};

/*
  Gives client components their texts, in the page's language only. An area's
  layout passes the namespaces its pages share. A page with its own namespace
  wraps its content in a second provider, which adds to the one above, so a
  shopper never downloads the dashboard texts.
*/
export default function TranslationsProvider({ messages, children }: TranslationsProviderProps) {
  const parent = useContext(TranslationsContext);
  const value = useMemo(() => ({ ...parent, ...messages }), [parent, messages]);
  return <TranslationsContext value={value}>{children}</TranslationsContext>;
}
