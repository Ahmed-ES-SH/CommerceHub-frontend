"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useEffectEvent, useLayoutEffect, useMemo, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { canBePaid } from "@/app/helpers/dashboard/adminPayoutAmount";
import { adminPayoutMessages } from "@/app/helpers/dashboard/adminPayoutMessages";
import { payoutNotice, submitAdminPayout, type AdminPayoutEnd } from "@/app/helpers/dashboard/adminPayoutOutcome";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useChangeThenRefresh } from "@/app/hooks/dashboard/useChangeThenRefresh";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { createAdminPayoutSchema, type AdminPayoutValues } from "@/app/lib/dashboard/adminPayoutSchema";
import type { AdminPayoutBalance, AdminPayoutDraft } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

const EMPTY_FORM: AdminPayoutValues = { storeId: "", amount: "", reference: "", note: "" };

/*
  The "Record a payout" form and its question (build notes 13). `balances` are
  the server's, read again after a payout; the question stays busy until then.
  A payout that didn't go through closes the question, keeps what was typed and
  says why in the form, which `popup` opens and closes. The demo admin is told
  by a toast instead.
*/
export function useAdminPayoutForm(
  locale: Locale,
  balances: AdminPayoutBalance[],
  popup: { open: () => void; close: () => void },
) {
  const t = useTranslation("payouts");
  const { showToast } = useToast();
  const demoReadOnly = useAdminDemoReadOnly();
  const { run, busy, outcome, clear } = useChangeThenRefresh<AdminPayoutEnd>();
  const [draft, setDraft] = useState<AdminPayoutDraft | null>(null);
  const [asked, setAsked] = useState(false);
  /*
    The chosen store's paid-out total as the admin saw it. The API saves nothing
    if the total moved since, so a retry, a second tab or another admin can't
    pay twice. Reading the page again must not change it: that would vouch for
    payouts the admin was never told about.
  */
  const [paidOutSeen, setPaidOutSeen] = useState(0);
  const messages = useMemo(() => adminPayoutMessages(t.errors, locale), [t, locale]);
  const schema = useMemo(() => createAdminPayoutSchema(balances, messages), [balances, messages]);
  const form = useForm<AdminPayoutValues, unknown, AdminPayoutDraft>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY_FORM,
    // Never on blur: an error that appears on pointerdown moves the pressed button away before its click.
    mode: "onChange",
  });
  const [storeId, amount] = useWatch({ control: form.control, name: ["storeId", "amount"] });
  const focusField = useFocusRequest<keyof AdminPayoutValues>(form.setFocus);
  const findBalance = (id: string) => balances.find((balance) => balance.store.id === id);
  const rememberPaidOut = (id: string) => setPaidOutSeen(findBalance(id)?.paid_out_cents ?? 0);

  // Next.js keeps a page that was left, and an old question must not come back with it.
  useLayoutEffect(() => () => setDraft(null), []);

  /* The last message goes. So does the answered question, which would otherwise open again without it. */
  function forgetLastAnswer() {
    setAsked(false);
    clear();
  }

  /** Starts an empty form for a store, so a note meant for one store never goes to another. */
  function startOver(chosenStoreId: string) {
    forgetLastAnswer();
    form.reset({ ...EMPTY_FORM, storeId: chosenStoreId });
    rememberPaidOut(chosenStoreId);
    focusField("amount");
  }

  /** Another store in the select keeps what was typed, and the amount is checked against it. */
  function changeStore() {
    forgetLastAnswer();
    const chosenStoreId = form.getValues("storeId");
    rememberPaidOut(chosenStoreId);
    const chosen = findBalance(chosenStoreId);
    if (chosen && canBePaid(chosen) && form.getValues("amount")) void form.trigger("amount");
    else form.clearErrors("amount");
  }

  const settle = useEffectEvent(({ draft: sent, result }: AdminPayoutEnd) => {
    if (result.ok) {
      form.reset(EMPTY_FORM);
      popup.close();
      showToast(t.recorded, null);
      return;
    }
    if (demoReadOnly(result.code)) return;
    // Also after the visitor left while it was being sent, which closed the form.
    popup.open();
    const balance = findBalance(sent.balance.store.id);
    const canStillBePaid = balance !== undefined && canBePaid(balance);
    if (result.code === "INSUFFICIENT_BALANCE") {
      form.setError("amount", { message: messages.balanceChanged({ ...sent.balance, ...result.money }) });
      focusField(canStillBePaid ? "amount" : "storeId");
    } else if (!canStillBePaid) {
      focusField("storeId");
    }
  });
  useEffect(() => {
    if (outcome) settle(outcome);
  }, [outcome]);

  /*
    Asking again takes the last message away. The newer total of PAYOUTS_CHANGED
    counts as seen only here, while its message is up: a message that was lost by
    leaving the page leaves the old total, so the API refuses and says it again.
  */
  function dismissNotice() {
    if (outcome && !outcome.result.ok && outcome.result.code === "PAYOUTS_CHANGED") {
      setPaidOutSeen(outcome.result.money.paid_out_cents);
    }
    forgetLastAnswer();
  }

  const submit = form.handleSubmit((checked) => {
    setDraft(checked);
    setAsked(true);
  });

  return {
    form,
    balances,
    chosen: findBalance(storeId) ?? null,
    amount,
    notice: outcome ? payoutNotice(outcome, t.errors, locale) : null,
    question: {
      draft,
      open: asked && !outcome,
      busy,
      close: () => setAsked(false),
      record: (confirmed: AdminPayoutDraft) =>
        void run(() => submitAdminPayout(confirmed, paidOutSeen, locale)),
    },
    startOver,
    changeStore,
    ask: (event: FormEvent<HTMLFormElement>) => {
      dismissNotice();
      return submit(event);
    },
  };
}

export type AdminPayoutFormState = ReturnType<typeof useAdminPayoutForm>;
