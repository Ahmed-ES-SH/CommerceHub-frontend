import AdminCategoryActionButtons from "@/app/components/adminDashboard/admin/categories/AdminCategoryActionButtons";
import AdminCategoryPreview from "@/app/components/adminDashboard/admin/categories/AdminCategoryPreview";
import AdminCategoryProblemText from "@/app/components/adminDashboard/admin/categories/AdminCategoryProblemText";
import SelectField from "@/app/components/global/form/SelectField";
import TextField from "@/app/components/global/form/TextField";
import FormDialog from "@/app/components/global/FormDialog";
import { categoryLanguages, categoryName, categoryNameField } from "@/app/helpers/dashboard/adminCategoryNames";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { AdminCategoryFormState } from "@/app/hooks/dashboard/useAdminCategoryForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategoryAction, AdminCategoryField } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import { localeDirection, type Locale } from "@/app/lib/global/locales";

/*
  "Add a category", and the same dialog as "Edit Garden tools" (build notes
  14), beside what shoppers will see. The page's own language comes first, as
  it does in the list.
*/
export default function AdminCategoryForm({
  locale,
  panel,
  onAction,
}: {
  locale: Locale;
  panel: AdminCategoryFormState;
  onAction: (action: AdminCategoryAction, category: AdminCategory) => void;
}) {
  const t = useTranslation("categories");
  const { form, tree, busy, edited } = panel;
  const isLocked = edited !== null && edited.children.length > 0;
  const editedName = edited && isolate(categoryName(edited, locale));

  function errorOf(field: AdminCategoryField) {
    const problem = panel.problemOf(field);
    return problem && <AdminCategoryProblemText locale={locale} panel={panel} field={field} problem={problem} />;
  }

  return (
    <FormDialog
      open={panel.isOpen}
      onOpenChange={(next) => {
        if (!next) panel.requestClose();
      }}
      size="wide"
      title={editedName ? formatMessage(t.form.editTitle, { name: editedName }) : t.form.addTitle}
      submitLabel={edited ? t.form.save : t.form.add}
      busyLabel={t.form.saving}
      cancelLabel={t.form.cancel}
      closeLabel={t.dialogs.close}
      busy={busy}
      error={panel.notSaved ? t.errors.notSaved : null}
      onSubmit={panel.submit}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          {categoryLanguages(locale).map((language) => {
            const field = categoryNameField(language);
            return (
              <TextField
                key={field}
                id={ADMIN_CATEGORY_IDS[field]}
                label={t.form.names[language]}
                error={errorOf(field)}
                lang={language}
                dir={localeDirection(language)}
                autoComplete="off"
                required
                readOnly={busy}
                {...form.register(field)}
              />
            );
          })}
          <SelectField
            id="category-parent"
            label={t.form.parent}
            hint={
              isLocked && editedName
                ? formatMessage(t.form.parentLocked, { name: editedName })
                : t.form.parentHint
            }
            error={errorOf("parent_id")}
            {...form.register("parent_id", { onChange: panel.recheck })}
            disabled={busy || isLocked}
          >
            <option value="">{t.form.noParent}</option>
            {tree
              .filter((main) => main.id !== edited?.id)
              .map((main) => (
                <option key={main.id} value={main.id}>
                  {categoryName(main, locale)}
                </option>
              ))}
          </SelectField>
        </div>
        <AdminCategoryPreview locale={locale} panel={panel} />
      </div>
      {edited && (
        <div className="flex flex-col gap-1">
          <AdminCategoryActionButtons category={edited} busy={busy} onAction={onAction} />
          <p role="status" className="text-[0.95rem] font-semibold text-night-ink">
            {panel.notice && t.messages[panel.notice]}
          </p>
        </div>
      )}
    </FormDialog>
  );
}
