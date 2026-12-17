import { CircleAlert } from "lucide-react";
import AdminPayoutAmountField from "@/app/components/adminDashboard/admin/payouts/AdminPayoutAmountField";
import AdminPayoutReceipt from "@/app/components/adminDashboard/admin/payouts/AdminPayoutReceipt";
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
    <section
      aria-labelledby="payouts-form-title"
      className="@container flex flex-col gap-4 border-t-2 border-night-ink pt-4"
    >
      <h2 id="payouts-form-title" className="text-[1.15rem] leading-tight font-bold text-night-ink">
        {t.form.title}
      </h2>
      <form
        noValidate
        onSubmit={payout.ask}
        className="grid grid-cols-1 items-start gap-x-4 gap-y-4 @[40rem]:grid-cols-3 @[68rem]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.05fr)_auto]"
      >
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
          rows={2}
          className={`min-h-0 ${field}`}
          {...form.register("note")}
        />
        <AdminPayoutReceipt locale={locale} chosen={chosen} amount={payout.amount} />
        <div className="flex w-full flex-col gap-2 @[40rem]:mt-8 @[68rem]:w-44">
          <PillButton
            type="submit"
            variant="accent"
            disabled={isBlocked}
            aria-describedby={isBlocked ? `${AMOUNT_ID}-hint` : undefined}
            className="w-full whitespace-nowrap"
          >
            {t.form.record}
          </PillButton>
          {payout.notSaved && (
            <div role="alert">
              <p className="flex items-start gap-2 text-[0.85rem] font-semibold text-error-brick">
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
                {t.errors.notSaved}
              </p>
            </div>
          )}
        </div>
      </form>
    </section>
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
