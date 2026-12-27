import { moneyText } from "@/app/helpers/dashboard/adminPayoutMessages";
import { sendAdminPayout, type SendAdminPayoutResult } from "@/app/helpers/dashboard/sendAdminPayout";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { ChangeEnd } from "@/app/hooks/dashboard/useChangeThenRefresh";
import type { AdminPayoutDraft } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/** A payout that was sent, and what the API answered. */
export type AdminPayoutEnd = { draft: AdminPayoutDraft; result: SendAdminPayoutResult };

/* Whether the page's numbers may be behind now. The other refusals changed nothing. */
function mayHaveMoved(result: SendAdminPayoutResult): boolean {
  if (result.ok) return true;
  switch (result.code) {
    case "INSUFFICIENT_BALANCE":
    case "PAYOUTS_CHANGED":
    case "NO_ANSWER":
    case "STORE_GONE":
      return true;
    case "DEMO_READ_ONLY":
    case "SIGNED_OUT":
    case "TOO_MANY":
    case "FAILED":
      return false;
  }
}

/** Sends the payout of the question dialog. It does not throw. */
export async function submitAdminPayout(
  draft: AdminPayoutDraft,
  paidOutSeen: number,
  locale: Locale,
): Promise<ChangeEnd<AdminPayoutEnd>> {
  const result = await sendAdminPayout(
    {
      storeId: draft.balance.store.id,
      amount_cents: draft.amount_cents,
      paid_out_cents_seen: paidOutSeen,
      reference: draft.reference,
      note: draft.note,
    },
    locale,
  );
  return { outcome: { draft, result }, refresh: mayHaveMoved(result) };
}

/**
  What the form says above its buttons about a payout that did not go through.
  Null when it says nothing there: the payout was saved, the demo admin is told
  by a toast, and a balance that is too low is said under the amount.
*/
export function payoutNotice(
  { draft, result }: AdminPayoutEnd,
  texts: Messages["payouts"]["errors"],
  locale: Locale,
): string | null {
  if (result.ok) return null;
  const store = isolate(draft.balance.store.name);
  switch (result.code) {
    case "PAYOUTS_CHANGED": {
      if (!result.newest_payout) return formatMessage(texts.totalChanged, { store });
      const amount = moneyText(result.newest_payout.amount_cents, locale);
      return formatMessage(texts.payoutsChanged, { store, amount });
    }
    case "NO_ANSWER":
      return formatMessage(texts.noAnswer, { store });
    case "STORE_GONE":
      return formatMessage(texts.storeGone, { store });
    case "TOO_MANY":
      return texts.tooMany;
    case "FAILED":
    case "SIGNED_OUT":
      return texts.notSaved;
    case "INSUFFICIENT_BALANCE":
    case "DEMO_READ_ONLY":
      return null;
  }
}
