import * as z from "zod/mini";

/*
  The browser's check of what /bff answers when a payout is sent: the id of
  the recorded payout, or the `details` of a refusal, which are the store's
  money as it is now (contracts/admin.md, Recording a payout).
*/

export const sentPayoutAnswerSchema = z.object({ data: z.object({ id: z.string() }) });

const moneyFields = {
  available_cents: z.int(),
  pending_cents: z.int(),
  paid_out_cents: z.int(),
};

export const insufficientBalanceDetailsSchema = z.object(moneyFields);

export const payoutsChangedDetailsSchema = z.object({
  ...moneyFields,
  newest_payout: z.nullable(
    z.object({ amount_cents: z.int(), reference: z.nullable(z.string()), paid_at: z.string() }),
  ),
});

export type PayoutStoreMoney = z.infer<typeof insufficientBalanceDetailsSchema>;
export type NewestPayout = z.infer<typeof payoutsChangedDetailsSchema>["newest_payout"];
