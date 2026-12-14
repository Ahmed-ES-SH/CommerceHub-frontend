"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  changeAdminStoreStatus,
  type AdminStoreAction,
  type AdminStoreDecision,
} from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useAdminActionScenario } from "@/app/hooks/dashboard/useAdminActionScenario";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";

/** `id` is new for every question, so a dialog opened again starts with an empty reason. */
type AdminStoreQuestion = { id: number; action: AdminStoreAction };

/*
  The store of the details page and the four decisions about it (build
  notes 11). An answer stays on the page until the server's store is a newer
  one. A store that changed meanwhile closes the dialog, says so and is read
  again; a decision that was not saved keeps the dialog and its text. The
  question stays after the dialog closes, so it can hand the focus back.
*/
export function useAdminStoreStatus(serverStore: AdminStoreDetails) {
  const t = useTranslation("adminStores.details.dialogs");
  const router = useRouter();
  const { showToast } = useToast();
  const scenario = useAdminActionScenario();
  const demoReadOnly = useAdminDemoReadOnly();
  const [saved, setSaved] = useState<{ basedOn: string; store: AdminStoreDetails } | null>(null);
  const [question, setQuestion] = useState<AdminStoreQuestion | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const store = saved?.basedOn === serverStore.updated_at ? saved.store : serverStore;
  const close = () => setOpen(false);

  function ask(action: AdminStoreAction) {
    setFailed(false);
    setQuestion((last) => ({ id: (last?.id ?? 0) + 1, action }));
    setOpen(true);
  }

  function readAgain(message: string) {
    close();
    setSaved(null);
    showToast(message, null);
    router.refresh();
  }

  async function decide(decision: AdminStoreDecision) {
    setBusy(true);
    setFailed(false);
    const answer = await changeAdminStoreStatus(store, decision, scenario).finally(() => setBusy(false));
    if (answer.ok) {
      setSaved({ basedOn: serverStore.updated_at, store: answer.data });
      close();
      showToast(formatMessage(t[decision.action].done, { store: isolate(store.name) }), null);
    } else if (answer.code === "STORE_CHANGED") {
      readAgain(formatMessage(t.storeChanged, { owner: isolate(store.owner.name) }));
    } else if (answer.code === "STATUS_CHANGED") {
      readAgain(t.statusChanged);
    } else if (!demoReadOnly(answer.code, close)) {
      setFailed(true);
    }
  }

  return { store, question, open, busy, failed, ask, close, decide };
}
