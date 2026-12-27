import AdminPayoutAmountField from "@/app/components/adminDashboard/admin/payouts/AdminPayoutAmountField";
import AdminPayoutReceipt from "@/app/components/adminDashboard/admin/payouts/AdminPayoutReceipt";
import FormDialog from "@/app/components/global/FormDialog";
import SelectField from "@/app/components/global/form/SelectField";
import TextareaField from "@/app/components/global/form/TextareaField";
import TextField from "@/app/components/global/form/TextField";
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

/*
  "Record a payout" as a popup (build notes 13): the fields on one side, the
  receipt that follows them on the other. A store that can't be paid can still
  be chosen: the reason stands under the amount, and the amount and the button
  are off.
*/
export default function AdminPayoutForm({
  locale,
  payout,
  open,
  onOpenChange,
}: {
  locale: Locale;
  payout: AdminPayoutFormState;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useTranslation("payouts");
  const { form, balances, chosen } = payout;
  const { errors } = form.formState;
  const amountError = errors.amount?.message;
  const isBlocked = chosen !== null && !canBePaid(chosen);
  const canPayAll = chosen !== null && canBePaid(chosen);

  function payAll() {
    if (!chosen || !canBePaid(chosen)) return;
    form.setValue("amount", (chosen.available_cents / 100).toFixed(2), {
      shouldDirty: true,
      shouldValidate: true,
    });
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      size="wide"
      title={t.form.title}
      submitLabel={t.form.record}
      cancelLabel={t.form.closeForm}
      closeLabel={t.dialog.close}
      primaryDisabled={isBlocked}
      // Also off behind the question, in case the visitor left and came back while it was being sent.
      busy={payout.question.busy}
      onSubmit={payout.ask}
      error={payout.notice}
    >
      <div className="grid gap-5 sm:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] sm:items-stretch">
        <div className="flex flex-col gap-4">
          <SelectField
            id="payout-store"
            label={t.form.store}
            error={errors.storeId?.message}
            required
            // A disabled amount can't take the focus, so the select reads out why the balance is too low.
            aria-describedby={isBlocked && amountError ? `${AMOUNT_ID}-error` : undefined}
            {...form.register("storeId", { onChange: payout.changeStore })}
          >
            <option value="">{t.form.chooseStore}</option>
            {balances.map(({ store }) => (
              <option key={store.id} value={store.id}>
                {isolate(store.name)}
              </option>
            ))}
          </SelectField>
          <AdminPayoutAmountField
            id={AMOUNT_ID}
            label={t.form.amount}
            hint={
              chosen ? (
                <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  {!amountError && <span>{amountHint(t, chosen, locale)}</span>}
                  {canPayAll && (
                    <button
                      type="button"
                      onClick={payAll}
                      className="-my-2.5 inline-flex min-h-11 items-center rounded-md text-[0.85rem] font-semibold whitespace-nowrap text-awning-cobalt underline underline-offset-4 hover:text-night-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt"
                    >
                      {formatMessage(t.form.payAll, { amount: moneyText(chosen.available_cents, locale) })}
                    </button>
                  )}
                </span>
              ) : undefined
            }
            error={chosen ? amountError : undefined}
            inputMode="decimal"
            autoComplete="off"
            required
            disabled={isBlocked}
            className="tnum font-semibold"
            {...form.register("amount")}
          />
          <TextField
            id="payout-reference"
            label={t.form.reference}
            error={errors.reference?.message}
            autoComplete="off"
            dir="ltr"
            {...form.register("reference")}
          />
          <TextareaField
            id="payout-note"
            label={t.form.note}
            hint={chosen ? formatMessage(t.form.noteHint, { owner: isolate(chosen.owner_name) }) : undefined}
            error={errors.note?.message}
            dir="auto"
            rows={2}
            className="min-h-0"
            {...form.register("note")}
          />
        </div>
        <AdminPayoutReceipt locale={locale} chosen={chosen} amount={payout.amount} />
      </div>
    </FormDialog>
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
