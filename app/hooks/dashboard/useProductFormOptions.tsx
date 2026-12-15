"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import {
  addOptionValue,
  bringOptionBack,
  canBringBack,
  removeOptionKind,
  removeOptionRow,
  removeOptionValue,
  renameOptionKind,
} from "@/app/helpers/dashboard/productOptionChanges";
import {
  finishChange,
  isActive,
  newlyArchived,
  type OptionChange,
  type OptionContext,
  type OptionRows,
} from "@/app/helpers/dashboard/productOptionRows";
import { archivedText, refusalText } from "@/app/helpers/dashboard/productOptionMessages";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  PRODUCT_OPTION_KINDS_MAX,
  type ProductFormValues,
  type ProductFormVersionValues,
} from "@/app/lib/dashboard/productFormSchema";

export type OptionsNotice = { tone: "status" | "error"; text: string };

/*
  The options of the product form (build notes 6, Options): one version or
  several, the kinds and their values, and what the panel says after a change.
  The rules themselves are in app/helpers/dashboard/productOptionChanges.ts.
*/
export default function useProductFormOptions(
  form: UseFormReturn<ProductFormValues>,
  baseline: ProductFormValues,
) {
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const locale = useLocale();
  const mode = useWatch({ control: form.control, name: "optionMode" });
  const kinds = useWatch({ control: form.control, name: "optionKinds" });
  const versions = useWatch({ control: form.control, name: "versions" });
  const submitted = form.formState.isSubmitted;
  const [notice, setNotice] = useState<OptionsNotice | null>(null);
  const clearNotice = useCallback(() => setNotice(null), []);
  const keysMade = useRef(0);

  const saved = useMemo(
    () =>
      new Map(
        baseline.versions.flatMap((version) => (version.id ? [[version.id, version] as const] : [])),
      ),
    [baseline],
  );
  const makeKey = () => {
    keysMade.current += 1;
    return `added-${keysMade.current}`;
  };
  const hasValues = kinds.some((kind) => kind.values.length > 0);
  const savedOptions = [...saved.values()];
  const context = (): OptionContext => ({ saved, makeKey });

  const rowsNow = (): OptionRows => ({
    kinds: form.getValues("optionKinds"),
    versions: form.getValues("versions"),
  });

  function write(next: OptionRows) {
    form.setValue("optionKinds", next.kinds, { shouldDirty: true });
    form.setValue("versions", next.versions, { shouldDirty: true });
  }

  /** Messages belong to a place in the list, so they go when the list changes. */
  function checkAgain() {
    form.clearErrors(["optionKinds", "versions"]);
    if (submitted) void form.trigger(["optionKinds", "versions"]);
  }

  /** Applies a change. Gives back why it was refused, or null. */
  function change(run: (rows: OptionRows, context: OptionContext) => OptionChange): string | null {
    const before = rowsNow();
    const result = run(before, context());
    if (!result.ok) return refusalText(result.refusal, t);
    write(result.rows);
    checkAgain();
    const text = archivedText(newlyArchived(before, result.rows), t, locale, joiner);
    setNotice(text ? { tone: "status", text } : null);
    return null;
  }

  /** The same, for a button with no field to show the refusal under. */
  function changeOrTell(run: (rows: OptionRows, context: OptionContext) => OptionChange): boolean {
    const refusal = change(run);
    if (refusal) setNotice({ tone: "error", text: refusal });
    return refusal === null;
  }

  function renameKind(key: string, name: string) {
    write(renameOptionKind(rowsNow(), key, name));
    const names = form.getValues("optionKinds").flatMap((kind, index) => {
      const field = `optionKinds.${index}.name` as const;
      // A name can clash with another one, so the others' messages follow.
      return kind.key === key || form.getFieldState(field).error ? [field] : [];
    });
    void form.trigger(names);
  }

  /*
    A new name can make an option equal to an archived one, which then takes
    its place. That waits until the name is finished: a half-typed name must
    not swap anything.
  */
  function settleNames() {
    if (form.getValues("optionMode") === "one") return;
    const before = rowsNow();
    const result = finishChange(before, before, context());
    if (!result.ok) return;
    const order = (rows: OptionRows) => rows.versions.map((version) => version.key).join();
    if (order(before) === order(result.rows)) return;
    changeOrTell(() => result);
  }

  function addKind(): string | null {
    const before = rowsNow();
    if (before.kinds.length >= PRODUCT_OPTION_KINDS_MAX) return null;
    const key = makeKey();
    write({ ...before, kinds: [...before.kinds, { key, name: "", values: [] }] });
    checkAgain();
    return key;
  }

  /** The typed version, for the fields of the other mode: those can't show an unreadable price. */
  const typedVersions = () =>
    form.getValues("versions").map((version) =>
      Number.isNaN(version.compareAtPriceCents) ? { ...version, compareAtPriceCents: null } : version,
    );

  function switchToSeveral() {
    form.setValue("optionMode", "several", { shouldDirty: true });
    write({ kinds: [], versions: typedVersions() });
    addKind();
  }

  /** With no value added yet, the typed version is kept. Otherwise it starts again. */
  function switchToOne() {
    form.setValue("optionMode", "one", { shouldDirty: true });
    write({ kinds: [], versions: hasValues ? baseline.versions : typedVersions() });
    checkAgain();
    setNotice(null);
  }

  return {
    mode,
    kinds,
    versions,
    active: versions.filter(isActive),
    hasValues,
    /** Saved options can only be archived, so they never become one version. */
    canUseOne:
      (baseline.optionMode === "one" && !hasValues) ||
      (savedOptions.length <= 1 && savedOptions.every((option) => option.attributes.length === 0)),
    notice,
    clearNotice,
    switchToOne,
    switchToSeveral,
    addKind,
    renameKind,
    settleNames,
    removeKind: (key: string) =>
      changeOrTell((rows, rules) => removeOptionKind(rows, key, rules)),
    addValue: (key: string, value: string) =>
      change((rows, rules) => addOptionValue(rows, key, value, rules)),
    removeValue: (key: string, value: string) =>
      changeOrTell((rows, rules) => removeOptionValue(rows, key, value, rules)),
    removeRow: (key: string) => changeOrTell((rows, rules) => removeOptionRow(rows, key, rules)),
    bringBack: (key: string) => changeOrTell((rows, rules) => bringOptionBack(rows, key, rules)),
    canBringBack: (version: ProductFormVersionValues) =>
      canBringBack({ kinds, versions }, version),
  };
}

export type ProductFormOptionsState = ReturnType<typeof useProductFormOptions>;
