"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { withDecided } from "@/app/helpers/dashboard/adminFeaturedView";
import { decideAdminFeatured } from "@/app/helpers/dashboard/decideAdminFeatured";
import { focusFirst } from "@/app/helpers/dashboard/focusFirst";
import { serverDataMoved } from "@/app/helpers/dashboard/serverDataMoved";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useAdminActionScenario } from "@/app/hooks/dashboard/useAdminActionScenario";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type {
  AdminFeaturedData,
  AdminFeaturedLists,
  AdminFeaturedPress,
  AdminFeaturedProduct,
} from "@/app/lib/dashboard/adminFeaturedTypes";

/** What takes the focus when the pressed button is gone: the first of these that stands on the page. */
function focusTargets({ place, product }: AdminFeaturedPress): string[] {
  if (place === "search") return [ADMIN_FEATURED_IDS.result(product.id)];
  if (place === "now") return [ADMIN_FEATURED_IDS.nowTitle];
  if (place === "next") return [ADMIN_FEATURED_IDS.nextTitle];
  return [ADMIN_FEATURED_IDS.waitingTitle, ADMIN_FEATURED_IDS.nextTitle];
}

/*
  The lists of the page and the four decisions about a product (build notes
  14). Reject and Remove ask first. A decision stays on the page until the
  server sends other lists; a new search alone doesn't undo it. The question
  stays after its dialog closes, so the dialog can hand the focus back.
*/
export function useAdminFeatured(server: AdminFeaturedData, q: string) {
  const t = useTranslation("featured.messages");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showToast } = useToast();
  const scenario = useAdminActionScenario();
  const demoReadOnly = useAdminDemoReadOnly();
  const requestFocus = useFocusRequest(focusFirst);
  const [saved, setSaved] = useState<{ source: AdminFeaturedLists; decided: AdminFeaturedProduct[] } | null>(null);
  const [pending, setPending] = useState<AdminFeaturedPress | null>(null);
  const [failed, setFailed] = useState<AdminFeaturedPress | null>(null);
  const [question, setQuestion] = useState<AdminFeaturedPress | null>(null);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(q !== "");
  const [searchDone, setSearchDone] = useState<string | null>(null);
  const [seenQ, setSeenQ] = useState(q);

  const decided = saved && !serverDataMoved(saved.source, server.lists) ? saved.decided : [];

  if (seenQ !== q) {
    setSeenQ(q);
    if (q) setSearchOpen(true);
    setSearchDone(null);
    if (failed?.place === "search") setFailed(null);
  }

  function close() {
    setOpen(false);
    setFailed(null);
  }

  function closeSearch() {
    setSearchOpen(false);
    setSearchDone(null);
    setFailed((current) => (current?.place === "search" ? null : current));
    const current = searchParams.toString();
    const next = new URLSearchParams(current);
    next.delete("q");
    const query = next.toString();
    if (query !== current) router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function openSearch() {
    setFailed(null);
    setSearchDone(null);
    setSearchOpen(true);
  }

  function closeFor(press: AdminFeaturedPress) {
    if (press.place === "search") closeSearch();
    else if (press.decision === "reject" || press.decision === "unfeature") close();
  }

  async function send(press: AdminFeaturedPress) {
    const { product, decision } = press;
    setPending(press);
    setFailed(null);
    if (press.place === "search") setSearchDone(null);
    const answer = await decideAdminFeatured(product, decision, scenario).finally(() => setPending(null));
    if (answer.ok) {
      setSaved({
        source: server.lists,
        decided: [answer.data, ...decided.filter((other) => other.id !== product.id)],
      });
      if (press.place === "search") {
        setSearchDone(formatMessage(t[decision], { name: isolate(product.name) }));
        requestFocus(focusTargets(press));
        return;
      }
      closeFor(press);
      showToast(formatMessage(t[decision], { name: isolate(product.name) }), null);
      requestFocus(focusTargets(press));
      return;
    }
    if (answer.code === "ILLEGAL_TRANSITION") {
      const searchPress = press.place === "search";
      closeFor(press);
      showToast(t.alreadyDecided, null);
      router.refresh();
      requestFocus(searchPress ? [ADMIN_FEATURED_IDS.searchOpen] : focusTargets(press));
      return;
    }
    if (!demoReadOnly(answer.code, () => closeFor(press))) setFailed(press);
  }

  function press(next: AdminFeaturedPress) {
    if (pending) return;
    setFailed(null);
    if (next.decision === "approve" || next.decision === "feature") return void send(next);
    setQuestion(next);
    setOpen(true);
  }

  return {
    ...withDecided(server, decided),
    pending,
    failed,
    question,
    open,
    close,
    press,
    send,
    searchOpen,
    searchDone,
    openSearch,
    closeSearch,
  };
}

export type AdminFeaturedState = ReturnType<typeof useAdminFeatured>;
