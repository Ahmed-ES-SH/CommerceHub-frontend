"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { categoryLanguages, categoryNameField } from "@/app/helpers/dashboard/adminCategoryNames";
import { findCategory } from "@/app/helpers/dashboard/adminCategoryTree";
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
} from "@/app/lib/dashboard/adminCategoryTypes";
import type { AdminCategory } from "@/app/lib/dashboard/adminTypes";

/** What the form opens with: a category to edit, or a new one in a chosen place. */
type FormStart = { edited: AdminCategory | null; parentId: string };

const NEW_CATEGORY: FormStart = { edited: null, parentId: "" };

function focusElement(elementId: string) {
  document.getElementById(elementId)?.focus();
}

function startValues({ edited, parentId }: FormStart): AdminCategoryValues {
  return { name: edited?.name ?? "", name_ar: edited?.name_ar ?? "", parent_id: parentId };
}

/*
  The one panel that adds and edits (build notes 14). Opening another category
  asks first when something typed would be lost. Errors appear on saving and
  not on leaving a field: the text would push the list down between pressing
  and releasing its "Edit" button, and the click would be lost.
*/
export function useAdminCategoryForm({ tree, busy, send }: AdminCategoryTreeState) {
  const t = useTranslation("categories.messages");
  const { showToast } = useToast();
  const demoReadOnly = useAdminDemoReadOnly();
  const focusOn = useFocusRequest(focusElement);
  const firstNameId = ADMIN_CATEGORY_IDS[categoryNameField(categoryLanguages(useLocale())[0])];
  const [editedId, setEditedId] = useState<string | null>(null);
  const [waiting, setWaiting] = useState<FormStart>(NEW_CATEGORY);
  const [askDiscard, setAskDiscard] = useState(false);
  const [notSaved, setNotSaved] = useState(false);

  const edited = findCategory(tree, editedId);
  const schema = useMemo(() => createAdminCategorySchema(tree, edited), [tree, edited]);
  const form = useForm<AdminCategoryValues, unknown, AdminCategoryDraft>({
    resolver: zodResolver(schema),
    defaultValues: startValues(NEW_CATEGORY),
  });
  const { errors, isDirty, isSubmitted } = form.formState;
  const [name, nameAr, parentId] = useWatch({ control: form.control, name: ["name", "name_ar", "parent_id"] });

  function start(next: FormStart, focusId: string) {
    setEditedId(next.edited?.id ?? null);
    form.reset(startValues(next));
    setNotSaved(false);
    focusOn(focusId);
  }

  function open(next: FormStart) {
    start(next, next.edited ? ADMIN_CATEGORY_IDS.formTitle : firstNameId);
  }

  function openOrAsk(next: FormStart) {
    if (!isDirty) return open(next);
    setWaiting(next);
    setAskDiscard(true);
  }

  function edit(category: AdminCategory) {
    if (category.id === editedId) focusOn(ADMIN_CATEGORY_IDS.formTitle);
    else openOrAsk({ edited: category, parentId: category.parent_id ?? "" });
  }

  /** A name is compared with the names in the chosen place, so a new place checks it again. */
  function recheck() {
    if (isSubmitted) void form.trigger();
  }

  /** "Add a category here". A new category that was already being typed keeps its names. */
  function addInside(main: AdminCategory) {
    if (edited || !isDirty) return openOrAsk({ edited: null, parentId: main.id });
    form.setValue("parent_id", main.id, { shouldDirty: true });
    recheck();
    focusOn(firstNameId);
  }

  /** Clears a new category, or leaves the edited one as it was and goes back to its row. */
  function cancel() {
    start(NEW_CATEGORY, edited ? ADMIN_CATEGORY_IDS.edit(edited.id) : firstNameId);
  }

  async function save(draft: AdminCategoryDraft) {
    setNotSaved(false);
    const answer = await send((current, scenario) => saveAdminCategory(current, { draft, edited }, scenario));
    if (answer.ok) {
      cancel();
      showToast(edited ? t.saved : t.added, null);
      return;
    }
    if (!demoReadOnly(answer.code)) setNotSaved(true);
    focusOn(ADMIN_CATEGORY_IDS.save);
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
    problemOf: (field: AdminCategoryField) =>
      ADMIN_CATEGORY_PROBLEMS.find((problem) => problem === errors[field]?.message),
    discard: {
      open: askDiscard,
      close: () => setAskDiscard(false),
      confirm: () => {
        setAskDiscard(false);
        open(waiting);
      },
    },
    edit,
    addInside,
    cancel,
    recheck,
    focusOn,
    /** Leaves a category that was deleted. Its row is gone, so the list takes the focus. */
    leaveDeleted: () => start(NEW_CATEGORY, ADMIN_CATEGORY_IDS.listTitle),
    // Not awaited: the submit must be over before a saved form is emptied, or the new one starts as submitted.
    submit: form.handleSubmit((draft) => void save(draft)),
  };
}

export type AdminCategoryFormState = ReturnType<typeof useAdminCategoryForm>;
