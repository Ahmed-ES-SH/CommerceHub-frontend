"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { categoryLanguages, categoryNameField } from "@/app/helpers/dashboard/adminCategoryNames";
import { findCategory } from "@/app/helpers/dashboard/adminCategoryTree";
import { focusFirst } from "@/app/helpers/dashboard/focusFirst";
import { saveAdminCategory } from "@/app/helpers/dashboard/saveAdminCategory";
import type { AdminCategoryTreeState } from "@/app/hooks/dashboard/useAdminCategoryTree";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_CATEGORY_IDS } from "@/app/lib/dashboard/adminCategoryIds";
import { createAdminCategorySchema, type AdminCategoryValues } from "@/app/lib/dashboard/adminCategorySchema";
import {
  ADMIN_CATEGORY_PROBLEMS,
  type AdminCategoryDraft,
  type AdminCategoryField,
  type AdminCategoryNotice,
} from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

/** What the form opens with: a category to edit, or a new one in a chosen place. */
type FormStart = { edited: AdminCategory | null; parentId: string };

const NEW_CATEGORY: FormStart = { edited: null, parentId: "" };

function startValues({ edited, parentId }: FormStart): AdminCategoryValues {
  return { name: edited?.name ?? "", name_ar: edited?.name_ar ?? "", parent_id: parentId };
}

/*
  The one dialog that adds and edits (build notes 14). Closing it asks first
  when something typed would be lost. It closes while it asks, because Escape
  has already closed the native dialog by then; what was typed stays here, so
  "Keep editing" opens it again as it was.
*/
export function useAdminCategoryForm({ tree, busy, send }: AdminCategoryTreeState) {
  const t = useTranslation("categories.messages");
  const { showToast } = useToast();
  const demoReadOnly = useAdminDemoReadOnly();
  const focusOn = useFocusRequest(focusFirst);
  const firstNameId = ADMIN_CATEGORY_IDS[categoryNameField(categoryLanguages(useLocale())[0])];
  const [editedId, setEditedId] = useState<string | null>(null);
  const [openerId, setOpenerId] = useState<string>(ADMIN_CATEGORY_IDS.add);
  const [isOpen, setIsOpen] = useState(false);
  const [askDiscard, setAskDiscard] = useState(false);
  const [notSaved, setNotSaved] = useState(false);
  const [notice, setNotice] = useState<AdminCategoryNotice | null>(null);

  const edited = findCategory(tree, editedId);
  const schema = useMemo(() => createAdminCategorySchema(tree, edited), [tree, edited]);
  const form = useForm<AdminCategoryValues, unknown, AdminCategoryDraft>({
    resolver: zodResolver(schema),
    defaultValues: startValues(NEW_CATEGORY),
  });
  const { errors, isDirty, isSubmitted } = form.formState;
  const [name, nameAr, parentId] = useWatch({ control: form.control, name: ["name", "name_ar", "parent_id"] });

  function clearMessages() {
    setNotSaved(false);
    setNotice(null);
  }

  function start(next: FormStart) {
    setEditedId(next.edited?.id ?? null);
    form.reset(startValues(next));
    clearMessages();
  }

  function open(next: FormStart, openedBy: string) {
    start(next);
    setOpenerId(openedBy);
    setIsOpen(true);
    focusOn([firstNameId]);
  }

  /** Closes for good. The button that opened it can be gone, so "Add category" is next in line. */
  function finish(focusId = openerId) {
    setAskDiscard(false);
    setIsOpen(false);
    start(NEW_CATEGORY);
    focusOn([focusId, ADMIN_CATEGORY_IDS.add]);
  }

  /** Cancel, the X, Escape and the backdrop. A native dialog reports its own closing too, so only the first counts. */
  function requestClose() {
    if (!isOpen) return;
    if (!isDirty) return finish();
    setIsOpen(false);
    setAskDiscard(true);
  }

  function keepEditing() {
    if (!askDiscard) return;
    setAskDiscard(false);
    setIsOpen(true);
    focusOn([firstNameId]);
  }

  /** A name is compared with the names in the chosen place, so a new place checks it again. */
  function recheck() {
    if (isSubmitted) void form.trigger();
  }

  async function save(draft: AdminCategoryDraft) {
    clearMessages();
    const answer = await send((current, scenario) => saveAdminCategory(current, { draft, edited }, scenario));
    if (answer.ok) {
      finish();
      showToast(edited ? t.saved : t.added, null);
      return;
    }
    if (!demoReadOnly(answer.code, finish)) setNotSaved(true);
  }

  return {
    form,
    tree,
    busy,
    edited,
    values: { name, name_ar: nameAr, parent_id: parentId },
    isDirty,
    notSaved,
    setNotSaved,
    notice,
    setNotice,
    clearMessages,
    problemOf: (field: AdminCategoryField) =>
      ADMIN_CATEGORY_PROBLEMS.find((problem) => problem === errors[field]?.message),
    isOpen,
    requestClose,
    finish,
    discard: { open: askDiscard, keep: keepEditing, confirm: () => finish() },
    add: () => open(NEW_CATEGORY, ADMIN_CATEGORY_IDS.add),
    edit: (category: AdminCategory) =>
      open({ edited: category, parentId: category.parent_id ?? "" }, ADMIN_CATEGORY_IDS.edit(category.id)),
    addInside: (main: AdminCategory) =>
      open({ edited: null, parentId: main.id }, ADMIN_CATEGORY_IDS.addInside(main.id)),
    recheck,
    focusOn,
    /** The row of a deleted category is gone, so the list takes the focus. */
    leaveDeleted: () => finish(ADMIN_CATEGORY_IDS.listTitle),
    // Not awaited: the submit must be over before a saved form is emptied, or the new one starts as submitted.
    submit: form.handleSubmit((draft) => void save(draft)),
  };
}

export type AdminCategoryFormState = ReturnType<typeof useAdminCategoryForm>;
