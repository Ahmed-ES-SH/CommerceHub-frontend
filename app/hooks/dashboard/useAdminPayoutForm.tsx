"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { canBePaid } from "@/app/helpers/dashboard/adminPayoutAmount";
import { adminPayoutMessages } from "@/app/helpers/dashboard/adminPayoutMessages";
import { recordAdminPayout } from "@/app/helpers/dashboard/recordAdminPayout";
import { serverDataMoved } from "@/app/helpers/dashboard/serverDataMoved";
import { useAdminActionScenario } from "@/app/hooks/dashboard/useAdminActionScenario";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { createAdminPayoutSchema, type AdminPayoutValues } from "@/app/lib/dashboard/adminPayoutSchema";
import type { AdminPayoutBooks, AdminPayoutDraft, AdminPayoutLedger } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/** The books after a change on this page, and the server's balances they were built on. */
type ChangedLedger = { source: AdminPayoutBooks["balances"]; ledger: AdminPayoutLedger };

const EMPTY_FORM: AdminPayoutValues = { storeId: "", amount: "", reference: "", note: "" };

/*
  The "Record a payout" form, its question and the books it changes (build
  notes 13). The books stay on the page after a payout, also when the list
  is filtered, until the server sends other balances: its list then holds the
  payout too. A balance that changed meanwhile or a payout that was not saved
  closes the question and keeps what was typed.
*/
export function useAdminPayoutForm(
  locale: Locale,
  serverBooks: AdminPayoutBooks,
  onRecorded?: () => void,
) {
  const t = useTranslation("payouts");
  const { showToast } = useToast();
  const scenario = useAdminActionScenario();
  const demoReadOnly = useAdminDemoReadOnly();
  const [changed, setChanged] = useState<ChangedLedger | null>(null);
  const [draft, setDraft] = useState<AdminPayoutDraft | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notSaved, setNotSaved] = useState(false);

  const ledger =
    changed && !serverDataMoved(changed.source, serverBooks.balances)
      ? changed.ledger
      : { ...serverBooks, recorded: [] };
  const { balances } = ledger;
  const messages = useMemo(() => adminPayoutMessages(t.errors, locale), [t, locale]);
  const schema = useMemo(() => createAdminPayoutSchema(balances, messages), [balances, messages]);
  const form = useForm<AdminPayoutValues, unknown, AdminPayoutDraft>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY_FORM,
    mode: "onTouched",
  });
  const [storeId, amount] = useWatch({ control: form.control, name: ["storeId", "amount"] });
  const focusField = useFocusRequest<keyof AdminPayoutValues>(form.setFocus);
  const close = () => setOpen(false);

  /** Starts an empty form, so a note meant for one store never goes to another. */
  function startOver(chosenStoreId: string) {
    form.reset({ ...EMPTY_FORM, storeId: chosenStoreId });
    setNotSaved(false);
    focusField(chosenStoreId ? "amount" : "storeId");
  }

  /** A typed amount is checked against the newly chosen store. */
  function recheckAmount() {
    const chosen = balances.find((balance) => balance.store.id === form.getValues("storeId"));
    if (chosen && canBePaid(chosen) && form.getValues("amount")) void form.trigger("amount");
    else form.clearErrors("amount");
  }

  function changeLedger(next: AdminPayoutLedger) {
    setChanged({ source: serverBooks.balances, ledger: next });
  }

  function showChangedBalance(current: AdminPayoutLedger, chosenStoreId: string) {
    changeLedger(current);
    const balance = current.balances.find((candidate) => candidate.store.id === chosenStoreId);
    if (!balance) return;
    form.setError("amount", { message: messages.balanceChanged(balance) });
    focusField(canBePaid(balance) ? "amount" : "storeId");
  }

  async function record(confirmed: AdminPayoutDraft) {
    setBusy(true);
    const answer = await recordAdminPayout(ledger, confirmed, scenario).finally(() => setBusy(false));
    if (!answer.ok && demoReadOnly(answer.code, close)) return;
    close();
    if (answer.ok) {
      changeLedger(answer.data);
      startOver("");
      showToast(t.recorded, null);
      onRecorded?.();
    } else if (answer.code === "INSUFFICIENT_BALANCE") {
      showChangedBalance(answer.data, confirmed.balance.store.id);
    } else {
      setNotSaved(true);
    }
  }

  const ask = form.handleSubmit((checked) => {
    setNotSaved(false);
    setDraft(checked);
    setOpen(true);
  });

  return {
    form,
    ledger,
    chosen: balances.find((balance) => balance.store.id === storeId) ?? null,
    amount,
    notSaved,
    question: { draft, open, busy, close, record },
    startOver,
    recheckAmount,
    ask,
  };
}

export type AdminPayoutFormState = ReturnType<typeof useAdminPayoutForm>;
