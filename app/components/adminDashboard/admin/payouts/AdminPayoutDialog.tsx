import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import { leftAfterPayout } from "@/app/helpers/dashboard/adminPayoutAmount";
import { moneyText } from "@/app/helpers/dashboard/adminPayoutMessages";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { possessive } from "@/app/helpers/global/possessive";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminPayoutFormState } from "@/app/hooks/dashboard/useAdminPayoutForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutDraft } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The question before a payout is recorded, because it can't be changed or deleted afterwards. */
export default function AdminPayoutDialog({
  locale,
  question,
  draft,
}: {
  locale: Locale;
  question: AdminPayoutFormState["question"];
  draft: AdminPayoutDraft;
}) {
  const t = useTranslation("payouts.dialog");
  const { store, available_cents } = draft.balance;
  const reference = (draft.reference ?? "").trim();

  return (
    <ConfirmDialog
      open={question.open}
      onOpenChange={(next) => {
        if (!next) question.close();
      }}
      title={formatMessage(t.title, {
        amount: moneyText(draft.amount_cents, locale),
        store: isolate(store.name),
      })}
      description={
        <>
          {formatMessage(t.text, {
            store: isolate(possessive(store.name, locale)),
            left: moneyText(leftAfterPayout(available_cents, draft.amount_cents), locale),
          })}
          {reference && (
            <span className="mt-2 block">
              {richMessage(t.reference, {
                reference: (
                  <bdi dir="ltr" className="tnum wrap-anywhere">
                    {reference}
                  </bdi>
                ),
              })}
            </span>
          )}
        </>
      }
      confirmLabel={t.confirm}
      busyLabel={t.busy}
      cancelLabel={t.cancel}
      closeLabel={t.close}
      busy={question.busy}
      onConfirm={() => question.record(draft)}
    >
      {store.status === "suspended" && (
        <p className="rounded-lg bg-pavement px-4 py-3 font-semibold">
          {formatMessage(t.suspended, { store: isolate(store.name) })}
        </p>
      )}
    </ConfirmDialog>
  );
}
