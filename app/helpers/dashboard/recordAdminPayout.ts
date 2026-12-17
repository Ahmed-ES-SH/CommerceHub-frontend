import { ledgerWithPayout } from "@/app/helpers/dashboard/adminPayoutBooks";
import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { SAMPLE_ADMIN_NAME } from "@/app/lib/dashboard/adminConstants";
import type { AdminPayoutDraft, AdminPayoutLedger, AdminPayoutRow } from "@/app/lib/dashboard/adminPayoutTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export const PAYOUT_REFERENCE_MAX_LENGTH = 100;
export const PAYOUT_NOTE_MAX_LENGTH = 2000;

type RecordAdminPayoutCode =
  | "INVALID_AMOUNT"
  | "REFERENCE_TOO_LONG"
  | "NOTE_TOO_LONG"
  | "DEMO_READ_ONLY"
  | "FAILED";

/** A balance that is too low comes back with the books as they are now. */
type BalanceRefusal = { ok: false; code: "INSUFFICIENT_BALANCE"; data: AdminPayoutLedger };

function refusal(draft: AdminPayoutDraft, scenario: string): RecordAdminPayoutCode | null {
  if (scenario === "demo") return "DEMO_READ_ONLY";
  if (!Number.isSafeInteger(draft.amount_cents) || draft.amount_cents <= 0) return "INVALID_AMOUNT";
  if (draft.reference && draft.reference.length > PAYOUT_REFERENCE_MAX_LENGTH) return "REFERENCE_TOO_LONG";
  if (draft.note && draft.note.length > PAYOUT_NOTE_MAX_LENGTH) return "NOTE_TOO_LONG";
  return scenario === "save-failed" ? "FAILED" : null;
}

function availableCents(ledger: AdminPayoutLedger, storeId: string): number {
  return ledger.balances.find((balance) => balance.store.id === storeId)?.available_cents ?? 0;
}

function payoutRow(draft: AdminPayoutDraft): AdminPayoutRow {
  const { id, slug, name } = draft.balance.store;
  const at = new Date().toISOString();
  return {
    id: `${id}-${at}`,
    amount_cents: draft.amount_cents,
    reference: draft.reference,
    note: draft.note,
    created_at: at,
    store: { id, slug, name, ...adminStorePicture(draft.balance.store) },
    recorded_by: SAMPLE_ADMIN_NAME,
  };
}

/**
  The "balance-changed" sample: while the admin was typing, half of the
  store's balance was paid out. It happens once for each store, so the next
  try with a lower amount is recorded.
*/
function ledgerPaidMeanwhile(ledger: AdminPayoutLedger, draft: AdminPayoutDraft): AdminPayoutLedger {
  const id = `${draft.balance.store.id}-meanwhile`;
  const available = availableCents(ledger, draft.balance.store.id);
  if (available <= 0 || ledger.recorded.some((payout) => payout.id === id)) return ledger;
  const half = { ...draft, amount_cents: Math.ceil(available / 2), reference: null, note: null };
  return ledgerWithPayout(ledger, { ...payoutRow(half), id });
}

/*
  SWAP POINT: POST /admin/stores/{id}/payouts with the amount in cents, the
  reference and the note. The API checks the balance again and decides.
  After an answer that changed the balance, the page reads the balances, the
  totals and the list again; the sample sends them along.
*/
export async function recordAdminPayout(
  ledger: AdminPayoutLedger,
  draft: AdminPayoutDraft,
  scenario: string,
): Promise<ActionResult<AdminPayoutLedger, RecordAdminPayoutCode> | BalanceRefusal> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const code = refusal(draft, scenario);
  if (code) return { ok: false, code };
  const current = scenario === "balance-changed" ? ledgerPaidMeanwhile(ledger, draft) : ledger;
  if (draft.amount_cents > availableCents(current, draft.balance.store.id)) {
    return { ok: false, code: "INSUFFICIENT_BALANCE", data: current };
  }
  return { ok: true, data: ledgerWithPayout(current, payoutRow(draft)) };
}
