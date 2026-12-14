import { z } from "zod";
import { readPayoutAmount, type PayoutAmountProblem } from "@/app/helpers/dashboard/adminPayoutAmount";
import { PAYOUT_NOTE_MAX_LENGTH, PAYOUT_REFERENCE_MAX_LENGTH } from "@/app/helpers/dashboard/recordAdminPayout";
import type { AdminPayoutBalance, AdminPayoutDraft } from "@/app/lib/dashboard/adminPayoutTypes";

/*
  The "Record a payout" form (build notes 13; data-model.md, Payout). Every
  field holds the text as it was typed. The checks give back the payout with
  its amount in whole cents, so the text is read in one place.
*/

export type AdminPayoutMessages = Record<PayoutAmountProblem, string> & {
  noStore: string;
  aboveBalance: (balance: AdminPayoutBalance) => string;
  referenceTooLong: string;
  noteTooLong: string;
};

const payoutValues = z.object({
  storeId: z.string(),
  amount: z.string(),
  reference: z.string(),
  note: z.string(),
});

export type AdminPayoutValues = z.infer<typeof payoutValues>;

export function createAdminPayoutSchema(balances: AdminPayoutBalance[], messages: AdminPayoutMessages) {
  return payoutValues.transform((values, context): AdminPayoutDraft => {
    const refuse = (field: keyof AdminPayoutValues, message: string) =>
      context.addIssue({ code: "custom", path: [field], message });
    const balance = balances.find((candidate) => candidate.store.id === values.storeId);
    const amount = readPayoutAmount(values.amount);
    const reference = values.reference.trim();
    const note = values.note.trim();

    if (!balance) refuse("storeId", messages.noStore);
    if (typeof amount !== "number") refuse("amount", messages[amount]);
    else if (balance && amount > balance.available_cents) refuse("amount", messages.aboveBalance(balance));
    if (reference.length > PAYOUT_REFERENCE_MAX_LENGTH) refuse("reference", messages.referenceTooLong);
    if (note.length > PAYOUT_NOTE_MAX_LENGTH) refuse("note", messages.noteTooLong);

    if (!balance || typeof amount !== "number") return z.NEVER;
    return { balance, amount_cents: amount, reference: reference || null, note: note || null };
  });
}
