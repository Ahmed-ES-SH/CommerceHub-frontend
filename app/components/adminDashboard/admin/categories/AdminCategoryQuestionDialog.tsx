import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import { categoryName } from "@/app/helpers/dashboard/adminCategoryNames";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type {
  AdminCategoryActionsState,
  AdminCategoryQuestion,
} from "@/app/hooks/dashboard/useAdminCategoryActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The question before a category is deleted or hidden. A failed try keeps the dialog open. */
export default function AdminCategoryQuestionDialog({
  locale,
  busy,
  actions,
  question,
}: {
  locale: Locale;
  busy: boolean;
  actions: AdminCategoryActionsState;
  question: AdminCategoryQuestion;
}) {
  const t = useTranslation("categories.dialogs");
  const copy = t[question.action];

  return (
    <ConfirmDialog
      open={actions.open}
      onOpenChange={(next) => {
        if (!next) actions.close();
      }}
      title={formatMessage(copy.title, { name: isolate(categoryName(question.category, locale)) })}
      description={copy.text}
      confirmLabel={copy.confirm}
      busyLabel={copy.busy}
      cancelLabel={copy.cancel}
      closeLabel={t.close}
      busy={busy}
      error={actions.failed ? copy.failed : null}
      variant={question.action === "delete" ? "destructive" : "default"}
      onConfirm={() => actions.confirm(question)}
    />
  );
}
