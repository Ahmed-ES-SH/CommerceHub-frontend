import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import { categoryName } from "@/app/helpers/dashboard/adminCategoryNames";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { AdminCategoryFormState } from "@/app/hooks/dashboard/useAdminCategoryForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The form was closed while it holds something unsaved. It opens again when the answer is to keep editing. */
export default function AdminCategoryDiscardDialog({
  locale,
  edited,
  discard,
}: {
  locale: Locale;
  edited: AdminCategory | null;
  discard: AdminCategoryFormState["discard"];
}) {
  const t = useTranslation("categories.dialogs");

  return (
    <ConfirmDialog
      open={discard.open}
      onOpenChange={(next) => {
        if (!next) discard.keep();
      }}
      title={t.discard.title}
      description={
        edited ? formatMessage(t.discard.text, { name: isolate(categoryName(edited, locale)) }) : t.discard.textNew
      }
      confirmLabel={t.discard.confirm}
      cancelLabel={t.discard.cancel}
      closeLabel={t.close}
      onConfirm={discard.confirm}
    />
  );
}
