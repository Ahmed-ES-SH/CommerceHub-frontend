import { CircleAlert } from "lucide-react";
import AdminPayoutReceipt from "@/app/components/adminDashboard/admin/payouts/AdminPayoutReceipt";
import AdminPayoutsPanel from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsPanel";
import SelectField from "@/app/components/global/form/SelectField";
import TextareaField from "@/app/components/global/form/TextareaField";
import TextField from "@/app/components/global/form/TextField";
import PillButton from "@/app/components/global/PillButton";
import { canBePaid } from "@/app/helpers/dashboard/adminPayoutAmount";
import { moneyText } from "@/app/helpers/dashboard/adminPayoutMessages";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { AdminPayoutFormState } from "@/app/hooks/dashboard/useAdminPayoutForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

const AMOUNT_ID = "payout-amount";
/** Keeps a focused field clear of the bars at the top of the page. */
const field = "scroll-mt-40";

/*
  "Record a payout" with its receipt (build notes 13). A store that can't be
  paid can still be chosen: the reason stands under the amount, and the
  amount and the button are off.
*/
export default function AdminPayoutForm({ locale, payout }: { locale: Locale; payout: AdminPayoutFormState }) {
  const t = useTranslation("payouts");
  const { form, ledger, chosen } = payout;
  const { errors } = form.formState;
  const isBlocked = chosen !== null && !canBePaid(chosen);

  return (
    <AdminPayoutsPanel id="payouts-form-title" title={t.form.title} className="xl:col-span-2">
      <form noValidate onSubmit={payout.ask} className="grid gap-6 @[40rem]:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <SelectField
            id="payout-store"
            label={t.form.store}
            error={errors.storeId?.message}
            required
            className={field}
            {...form.register("storeId", { onChange: payout.recheckAmount })}
          >
            <option value="">{t.form.chooseStore}</option>
            {ledger.balances.map(({ store }) => (
              <option key={store.id} value={store.id}>
                {isolate(store.name)}
              </option>
            ))}
          </SelectField>
          <TextField
            id={AMOUNT_ID}
            label={t.form.amount}
            hint={chosen ? amountHint(t, chosen, locale) : undefined}
            error={errors.amount?.message}
            inputMode="decimal"
            autoComplete="off"
            dir="ltr"
            required
            disabled={isBlocked}
            className={`tnum font-semibold ${field}`}
            {...form.register("amount")}
          />
          <TextField
            id="payout-reference"
            label={t.form.reference}
            error={errors.reference?.message}
            autoComplete="off"
            dir="ltr"
            className={field}
            {...form.register("reference")}
          />
          <TextareaField
            id="payout-note"
            label={t.form.note}
            hint={chosen ? formatMessage(t.form.noteHint, { owner: isolate(chosen.owner_name) }) : undefined}
            error={errors.note?.message}
            dir="auto"
            className={field}
            {...form.register("note")}
          />
        </div>
        <AdminPayoutReceipt locale={locale} chosen={chosen} amount={payout.amount}>
          <div role="alert">
            {payout.notSaved && (
              <p className="flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick">
                <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
                {t.errors.notSaved}
              </p>
            )}
          </div>
          <PillButton
            type="submit"
            variant="accent"
            disabled={isBlocked}
            aria-describedby={isBlocked ? `${AMOUNT_ID}-hint` : undefined}
            className="w-full"
          >
            {t.form.record}
          </PillButton>
        </AdminPayoutReceipt>
      </form>
    </AdminPayoutsPanel>
  );
}

/** The most the store can be paid, or why it can't be paid. */
function amountHint(t: Messages["payouts"], balance: AdminPayoutBalance, locale: Locale): string {
  const store = isolate(balance.store.name);
  const { available_cents: available, pending_cents: pending } = balance;
  if (available > 0) return formatMessage(t.form.upTo, { amount: moneyText(available, locale) });
  if (available < 0) return formatMessage(t.blocked.owes, { store, amount: moneyText(-available, locale) });
  if (pending > 0) return formatMessage(t.blocked.onHold, { store, amount: moneyText(pending, locale) });
  return formatMessage(t.blocked.nothing, { store });
}
