"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  changeAdminStoreStatus,
  type AdminStoreAction,
  type AdminStoreDecision,
  type AdminStoreReasonProblem,
} from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import { routes } from "@/app/lib/global/routes";

/** `id` is new for every question, so a dialog opened again starts with an empty reason. */
type AdminStoreQuestion = { id: number; action: AdminStoreAction };

/*
  The store of the details page and the four decisions about it (build
  notes 11). An answer stays on the page until the server's store is a newer
  one. A store that changed meanwhile closes the dialog, says so and is read
  again, and a deleted one gives way to the list; a decision that failed, or
  got no answer, keeps the dialog and its text. The question stays after the
  dialog closes, so it can hand the focus back.
*/
export function useAdminStoreStatus(serverStore: AdminStoreDetails) {
  const t = useTranslation("adminStores.details.dialogs");
  const locale = useLocale();
  const router = useRouter();
  const { showToast } = useToast();
  const demoReadOnly = useAdminDemoReadOnly();
  const [saved, setSaved] = useState<{ basedOn: string; store: AdminStoreDetails } | null>(null);
  const [question, setQuestion] = useState<AdminStoreQuestion | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const store = saved?.basedOn === serverStore.updated_at ? saved.store : serverStore;
  const close = () => setOpen(false);

  function ask(action: AdminStoreAction) {
    setError(null);
    setQuestion((last) => ({ id: (last?.id ?? 0) + 1, action }));
    setOpen(true);
  }

  function showSaved(action: AdminStoreAction, answered: AdminStoreDetails) {
    setSaved({ basedOn: serverStore.updated_at, store: answered });
    close();
    showToast(formatMessage(t[action].done, { store: isolate(store.name) }), null);
    // So the list and the Overview are right on the way back.
    router.refresh();
  }

  function readAgain(message: string) {
    close();
    setSaved(null);
    showToast(message, null);
    router.refresh();
  }

  function leaveDeletedStore() {
    close();
    showToast(formatMessage(t.deleted, { store: isolate(store.name) }), null);
    router.replace(routes.admin.stores(locale));
    // Drops what the router kept of earlier pages, which still show the store.
    router.refresh();
  }

  /** Answers with what is wrong with the reason, for the dialog to show at its field; otherwise null. */
  async function decide(decision: AdminStoreDecision): Promise<AdminStoreReasonProblem | null> {
    setBusy(true);
    setError(null);
    const answer = await changeAdminStoreStatus(store, decision, locale);
    setBusy(false);
    if (answer.ok) {
      showSaved(decision.action, answer.data);
    } else if (answer.code === "REASON_REQUIRED" || answer.code === "REASON_TOO_LONG") {
      return answer.code;
    } else if (answer.code === "STORE_CHANGED") {
      readAgain(formatMessage(t.storeChanged, { owner: isolate(store.owner.name) }));
    } else if (answer.code === "STATUS_CHANGED") {
      readAgain(t.statusChanged);
    } else if (answer.code === "STORE_GONE") {
      leaveDeletedStore();
    } else if (!demoReadOnly(answer.code, close)) {
      setError(answer.code === "NO_ANSWER" ? t.noAnswer : t.notSaved);
    }
    return null;
  }

  return { store, question, open, busy, error, ask, close, decide };
}
