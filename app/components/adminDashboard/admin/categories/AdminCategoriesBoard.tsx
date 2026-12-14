"use client";

import AdminCategoriesCounts from "@/app/components/adminDashboard/admin/categories/AdminCategoriesCounts";
import AdminCategoriesHeading from "@/app/components/adminDashboard/admin/categories/AdminCategoriesHeading";
import AdminCategoriesList from "@/app/components/adminDashboard/admin/categories/AdminCategoriesList";
import AdminCategoryDiscardDialog from "@/app/components/adminDashboard/admin/categories/AdminCategoryDiscardDialog";
import AdminCategoryForm from "@/app/components/adminDashboard/admin/categories/AdminCategoryForm";
import AdminCategoryPreview from "@/app/components/adminDashboard/admin/categories/AdminCategoryPreview";
import AdminCategoryQuestionDialog from "@/app/components/adminDashboard/admin/categories/AdminCategoryQuestionDialog";
import { useAdminCategoryActions } from "@/app/hooks/dashboard/useAdminCategoryActions";
import { useAdminCategoryForm } from "@/app/hooks/dashboard/useAdminCategoryForm";
import { useAdminCategoryTree } from "@/app/hooks/dashboard/useAdminCategoryTree";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The whole page after loading. One change moves the counts, the form, the preview and the list together. */
export default function AdminCategoriesBoard({
  locale,
  serverTree,
}: {
  locale: Locale;
  serverTree: AdminCategory[];
}) {
  const categories = useAdminCategoryTree(serverTree);
  const panel = useAdminCategoryForm(categories);
  const actions = useAdminCategoryActions(categories.send, panel);
  const { dialog: leaveDialog } = useUnsavedChanges(panel.isDirty);
  const { tree, busy } = categories;

  return (
    <>
      <AdminCategoriesHeading>
        {tree.length > 0 && <AdminCategoriesCounts locale={locale} tree={tree} />}
      </AdminCategoriesHeading>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <AdminCategoryForm locale={locale} panel={panel} onAction={actions.press} />
        <AdminCategoryPreview locale={locale} panel={panel} />
      </div>
      <AdminCategoriesList
        locale={locale}
        tree={tree}
        busy={busy}
        onEdit={panel.edit}
        onAddInside={panel.addInside}
      />
      <AdminCategoryDiscardDialog locale={locale} edited={panel.edited} discard={panel.discard} />
      {actions.question && (
        <AdminCategoryQuestionDialog
          locale={locale}
          busy={busy}
          actions={actions}
          question={actions.question}
        />
      )}
      {leaveDialog}
    </>
  );
}
