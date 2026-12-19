import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import { featuredActionFailure } from "@/app/helpers/dashboard/adminFeaturedView";
import { isolate } from "@/app/helpers/global/isolate";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedPress } from "@/app/lib/dashboard/adminFeaturedTypes";

/* The question before a nomination is rejected or a product is removed. A failed try keeps the dialog open. */
export default function AdminFeaturedQuestionDialog({
  board,
  question,
}: {
  board: AdminFeaturedState;
  question: AdminFeaturedPress;
}) {
  const t = useTranslation("featured");
  const copy = question.decision === "reject" ? t.dialogs.reject : t.dialogs.unfeature;
  const action = t.actions[question.decision];

  return (
    <ConfirmDialog
      open={board.open}
      onOpenChange={(next) => {
        if (!next) board.close();
      }}
      title={formatMessage(copy.title, { name: isolate(question.product.name) })}
      description={formatMessage(copy.text, { store: isolate(question.product.store.name) })}
      confirmLabel={action.label}
      busyLabel={action.busy}
      cancelLabel={t.dialogs.cancel}
      closeLabel={t.dialogs.close}
      busy={board.pending !== null}
      error={board.failed ? featuredActionFailure(action.failed, question.product) : null}
      onConfirm={() => board.send(question)}
    />
  );
}
