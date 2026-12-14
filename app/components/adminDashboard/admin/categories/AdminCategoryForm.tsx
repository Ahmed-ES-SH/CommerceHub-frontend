import { CircleAlert } from "lucide-react";
import AdminCategoryActionButtons from "@/app/components/adminDashboard/admin/categories/AdminCategoryActionButtons";
import AdminCategoryProblemText from "@/app/components/adminDashboard/admin/categories/AdminCategoryProblemText";
import SelectField from "@/app/components/global/form/SelectField";
import TextField from "@/app/components/global/form/TextField";
import PillButton from "@/app/components/global/PillButton";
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
  "Add a category", and the same panel as "Edit Garden tools" (build notes
  14). The page's own language comes first, as it does in the list.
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
    <section
      aria-labelledby={ADMIN_CATEGORY_IDS.formTitle}
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4 xl:col-span-2"
    >
      <h2
        id={ADMIN_CATEGORY_IDS.formTitle}
        tabIndex={-1}
        className="scroll-mt-40 font-heading text-[1.35rem] leading-tight font-extrabold wrap-anywhere text-night-ink [font-stretch:120%]"
      >
        {editedName ? formatMessage(t.form.editTitle, { name: editedName }) : t.form.addTitle}
      </h2>
      <form noValidate aria-busy={busy || undefined} onSubmit={panel.submit} className="grid gap-5">
        <div className="grid items-start gap-4 sm:grid-cols-2">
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
                className="scroll-mt-40"
                {...form.register(field)}
              />
            );
          })}
        </div>
        <SelectField
          id="category-parent"
          label={t.form.parent}
          hint={
            isLocked && editedName
              ? formatMessage(t.form.parentLocked, { name: editedName })
              : t.form.parentHint
          }
          error={errorOf("parent_id")}
          className="scroll-mt-40"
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
        <div>
          <div role="alert">
            {panel.notSaved && (
              <p className="mb-4 flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick">
                <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
                {t.errors.notSaved}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton id={ADMIN_CATEGORY_IDS.save} type="submit" variant="accent" disabled={busy}>
              {busy ? t.form.saving : edited ? t.form.save : t.form.add}
            </PillButton>
            <PillButton variant="line" disabled={busy} onClick={panel.cancel} className="min-h-11">
              {edited ? t.form.cancel : t.form.clear}
            </PillButton>
          </div>
        </div>
      </form>
      {edited && <AdminCategoryActionButtons category={edited} busy={busy} onAction={onAction} />}
    </section>
  );
}
