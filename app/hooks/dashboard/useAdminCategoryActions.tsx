"use client";

import { useState } from "react";
import { deleteAdminCategory } from "@/app/helpers/dashboard/deleteAdminCategory";
import { saveAdminCategoryVisibility } from "@/app/helpers/dashboard/saveAdminCategoryVisibility";
import type { AdminCategoryFormState } from "@/app/hooks/dashboard/useAdminCategoryForm";
import type { AdminCategoryTreeState } from "@/app/hooks/dashboard/useAdminCategoryTree";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import type { AdminCategoryAction } from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

export type AdminCategoryQuestion = { action: Exclude<AdminCategoryAction, "show">; category: AdminCategory };

/*
  Delete, hide and show in the edit panel (build notes 14). The first two ask
  before anything is sent, and the question stays after its dialog closes, so
  the dialog can hand the focus back. Names typed in the panel stay when the
  category is hidden or shown.
*/
export function useAdminCategoryActions(send: AdminCategoryTreeState["send"], panel: AdminCategoryFormState) {
  const t = useTranslation("categories.messages");
  const { showToast } = useToast();
  const demoReadOnly = useAdminDemoReadOnly();
  const [question, setQuestion] = useState<AdminCategoryQuestion | null>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const close = () => setOpen(false);

  async function show(category: AdminCategory) {
    panel.setNotSaved(false);
    const answer = await send((tree, scenario) =>
      saveAdminCategoryVisibility(tree, { ...category, is_active: true }, scenario),
    );
    if (answer.ok) {
      showToast(t.shown, null);
      panel.focusOn(ADMIN_CATEGORY_IDS.formTitle);
      return;
    }
    if (!demoReadOnly(answer.code)) panel.setNotSaved(true);
    panel.focusOn(ADMIN_CATEGORY_IDS.action("show"));
  }

  function press(action: AdminCategoryAction, category: AdminCategory) {
    if (action === "show") return void show(category);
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
      if (!demoReadOnly(answer.code, close)) setFailed(true);
      return;
    }
    close();
    if (action === "delete") panel.leaveDeleted();
    else panel.focusOn(ADMIN_CATEGORY_IDS.formTitle);
    showToast(action === "delete" ? t.deleted : t.hidden, null);
  }

  return { question, open, failed, close, press, confirm };
}

export type AdminCategoryActionsState = ReturnType<typeof useAdminCategoryActions>;
