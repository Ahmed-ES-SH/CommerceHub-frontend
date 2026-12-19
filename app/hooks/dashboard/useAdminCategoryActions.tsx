"use client";

import { useState } from "react";
import { categoryActions } from "@/app/helpers/dashboard/adminCategoryActions";
import { deleteAdminCategory } from "@/app/helpers/dashboard/deleteAdminCategory";
import { saveAdminCategoryVisibility } from "@/app/helpers/dashboard/saveAdminCategoryVisibility";
import type { AdminCategoryFormState } from "@/app/hooks/dashboard/useAdminCategoryForm";
import type { AdminCategoryTreeState } from "@/app/hooks/dashboard/useAdminCategoryTree";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategoryAction, AdminCategoryNotice } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

export type AdminCategoryQuestion = { action: Exclude<AdminCategoryAction, "show">; category: AdminCategory };

/*
  Delete, hide and show in the edit dialog (build notes 14). The first two ask
  before anything is sent, and the question stays after its dialog closes, so
  the dialog can hand the focus back. Hiding and showing keep the edit dialog
  open with the names typed in it, so it says the result itself: a toast would
  stand behind it.
*/
export function useAdminCategoryActions(send: AdminCategoryTreeState["send"], panel: AdminCategoryFormState) {
  const t = useTranslation("categories.messages");
  const { showToast } = useToast();
  const demoReadOnly = useAdminDemoReadOnly();
  const [question, setQuestion] = useState<AdminCategoryQuestion | null>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const close = () => setOpen(false);

  /** The pressed button is gone, so the focus goes to the one that took its place. */
  function showChanged(notice: AdminCategoryNotice, changed: AdminCategory) {
    panel.setNotice(notice);
    panel.focusOn(categoryActions(changed).map(ADMIN_CATEGORY_IDS.action));
  }

  async function show(category: AdminCategory) {
    panel.clearMessages();
    const answer = await send((tree, scenario) =>
      saveAdminCategoryVisibility(tree, { ...category, is_active: true }, scenario),
    );
    if (answer.ok) {
      showChanged("shown", { ...category, is_active: true });
      return;
    }
    if (demoReadOnly(answer.code, panel.finish)) return;
    panel.setNotSaved(true);
    panel.focusOn([ADMIN_CATEGORY_IDS.action("show")]);
  }

  function press(action: AdminCategoryAction, category: AdminCategory) {
    if (action === "show") return void show(category);
    panel.clearMessages();
    setFailed(false);
    setQuestion({ action, category });
    setOpen(true);
  }

  async function confirm({ action, category }: AdminCategoryQuestion) {
    setFailed(false);
    const answer = await send((tree, scenario) =>
      action === "delete"
        ? deleteAdminCategory(tree, category, scenario)
        : saveAdminCategoryVisibility(tree, { ...category, is_active: false }, scenario),
    );
    if (!answer.ok) {
      const closeBoth = () => {
        close();
        panel.finish();
      };
      if (!demoReadOnly(answer.code, closeBoth)) setFailed(true);
      return;
    }
    close();
    if (action === "hide") return showChanged("hidden", { ...category, is_active: false });
    panel.leaveDeleted();
    showToast(t.deleted, null);
  }

  return { question, open, failed, close, press, confirm };
}

export type AdminCategoryActionsState = ReturnType<typeof useAdminCategoryActions>;
