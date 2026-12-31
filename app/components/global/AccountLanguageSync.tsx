"use client";

import { useEffect } from "react";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useSession } from "@/app/hooks/global/useSession";
import type { Locale } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/me";
import { keepAccountLanguage } from "@/app/lib/global/sessionStore";

/*
  Keeps the account's language, which the emails use, equal to the page's:
  after signing in, after the header's switch, and on a page opened in the
  other language. It tells no other tab, or two tabs in different languages
  would overwrite each other without end.

  What it remembers lives outside the component. Next.js keeps a page it
  leaves and runs its effects again on the way back, so a ref would still
  hold what was true before the visitor went elsewhere.
*/

/** The person and page language that were compared last. */
let handled = "";
/** The last save that isn't answered yet. */
let pending: { userId: number; locale: Locale } | null = null;
/** Saves go one after the other, so the API gets them in the order they were chosen. */
let queue: Promise<void> = Promise.resolve();

function matchPageLanguage(me: Me, locale: Locale) {
  // An older API sends no language. Demo accounts are shared, so a visitor leaves theirs alone.
  if (!me.locale || me.is_demo) return;
  const comparison = `${me.id} ${locale}`;
  if (comparison === handled) return;
  handled = comparison;
  // While a save is on its way, the account is about to have that language.
  const accountLocale = pending?.userId === me.id ? pending.locale : me.locale;
  if (accountLocale === locale) return;

  const save = { userId: me.id, locale };
  pending = save;
  queue = queue.then(async () => {
    const answer = await sendToBff({ method: "PATCH", path: "/bff/me", body: { locale }, locale });
    if (pending === save) pending = null;
    if (answer.kind === "ok") keepAccountLanguage(save.userId, locale);
  });
}

export default function AccountLanguageSync() {
  const locale = useLocale();
  const session = useSession();
  const me = session.status === "signedIn" ? session.me : null;

  useEffect(() => {
    if (me) matchPageLanguage(me, locale);
  }, [me, locale]);

  return null;
}
