import { toStoreLook } from "@/app/helpers/global/orderMappers";
import type {
  ApiAdminPayout,
  ApiAdminPayoutList,
  ApiAdminStoreBalance,
  ApiAdminStoreBalances,
} from "@/app/lib/dashboard/adminPayoutAnswerSchemas";
import type {
  AdminPayoutBalance,
  AdminPayoutRow,
  AdminPayoutsAnswer,
} from "@/app/lib/dashboard/adminPayoutTypes";

/* How the admin's balances and payouts map onto adminPayoutTypes.ts. */

function toBalance({ store, ...money }: ApiAdminStoreBalance): AdminPayoutBalance {
  return { ...money, store: { ...toStoreLook(store), status: store.status } };
}

function toPayoutRow({ id, paid_at, paid_by, store, ...payout }: ApiAdminPayout): AdminPayoutRow {
  return { ...payout, id: String(id), created_at: paid_at, recorded_by: paid_by, store: toStoreLook(store) };
}

export function toAdminPayoutsAnswer(
  balances: ApiAdminStoreBalances,
  { data, meta }: ApiAdminPayoutList,
): AdminPayoutsAnswer {
  const { filter_store, ...page } = meta;
  return {
    balances: balances.data.map(toBalance),
    totals: balances.meta.totals,
    data: data.map(toPayoutRow),
    meta: page,
    filter_store: filter_store && toStoreLook(filter_store),
  };
}
