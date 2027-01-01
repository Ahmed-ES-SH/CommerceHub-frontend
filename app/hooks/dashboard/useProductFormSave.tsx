"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { readBackProduct } from "@/app/helpers/dashboard/readBackProduct";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { withServerIds } from "@/app/helpers/dashboard/productRebase";
import type { SaveFailure, SaveRun } from "@/app/helpers/dashboard/productSaveRun";
import { saveFailureText } from "@/app/helpers/dashboard/productSaveMessages";
import {
  createProduct,
  isSaved,
  saveAfterDetails,
  saveDetails,
} from "@/app/helpers/dashboard/saveProduct";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import useProductFormRefusals from "@/app/hooks/dashboard/useProductFormRefusals";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";
import { routes } from "@/app/lib/global/routes";

/** The product a send works on: none yet, or its id, with what was last read of it. */
type Target = { productId: string | null; product: VendorProduct | null };

export type SaveNotice = { text: string; retry: boolean };

/*
  The product form's save (build notes 6): the saving lock, the toast and the
  way back to Products, and what happens after a step fails. A failed step is
  followed by a read of the product before "Try again" is offered, so a change
  that arrived although no answer did is not sent twice. A failed save never
  clears what the seller typed.
*/
export default function useProductFormSave({
  productForm,
  errors,
}: {
  productForm: ProductFormState;
  errors: ProductFormErrors;
}) {
  const router = useRouter();
  const locale = useLocale();
  const toast = useToast();
  const joiner = useTranslation("common.listJoiner");
  const t = useTranslation("productForm");
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<SaveNotice | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const markRefused = useProductFormRefusals({ productForm, errors });
  // The last save may or may not have arrived: read the product before sending again.
  const unsure = useRef(false);
  const { form, readOnly, photos, storeId } = productForm;

  const runFor = (values: ProductFormValues): SaveRun => ({
    values,
    storeId,
    locale,
    knownPhotos: productForm.knownPhotoIds(),
    photos: photos.host,
  });

  function finish(fresh: VendorProduct | null, name: string) {
    unsure.current = !fresh;
    setShowSummary(false);
    productForm.startAgain(fresh);
    toast.showToast(formatMessage(t.bar.savedToast, { name: isolate(name) }), null);
    router.push(routes.vendor.products(locale));
  }

  /** Marks the refused fields, and says above the form what they don't say. */
  function showFailure(failed: SaveFailure, savedInPart: boolean) {
    const shownOnFields = markRefused(failed.refused ?? []);
    if (shownOnFields && !savedInPart) return;
    setFailure({
      text: shownOnFields ? t.failures.partly : saveFailureText(failed, t, joiner),
      // Trying again can't help the demo seller.
      retry: !shownOnFields && failed.problem.kind !== "demo",
    });
  }

  /** Reads the product after a failed step, then says what is left to do. */
  async function checkWhatArrived(failed: SaveFailure, sent: ProductFormValues, target: Target) {
    const latest = { ...sent, photos: form.getValues("photos") };
    const read = await readBackProduct(target.productId, latest);
    if (read.kind === "gone") return setFailure({ text: t.failures.gone, retry: false });
    // Nothing was created, so the refusal is all there is to say.
    if (read.kind === "absent" && failed.problem.kind !== "lost") {
      return showFailure(failed, false);
    }
    if (read.kind !== "found") {
      unsure.current = true;
      const text = read.kind === "absent" ? t.failures.lost : t.failures.unchecked;
      return setFailure({ text, retry: true });
    }
    if (!target.productId) productForm.created(read.productId);
    const now = withServerIds(latest, read.product, target.product, photos.lostKey());
    productForm.adopt(read.product, target.product);
    unsure.current = false;
    if (isSaved(now, read.product, productForm.knownPhotoIds())) {
      return finish(read.product, sent.name);
    }
    showFailure(failed, true);
  }

  async function recover(failed: SaveFailure, sent: ProductFormValues, target: Target) {
    const { kind } = failed.problem;
    if (kind === "stale") return reloadStalePage(t.failures.stale);
    if (kind === "notWritable") {
      // Earlier steps may have been saved, so a later send reads the product first.
      unsure.current = true;
      return setFailure({ text: t.failures.suspended, retry: false });
    }
    // A refused create made nothing, unless an earlier one without an answer did.
    if (!target.productId && kind !== "lost" && !unsure.current) {
      return showFailure(failed, false);
    }
    await checkWhatArrived(failed, sent, target);
  }

  /**
   * Creates the product when there is none yet, and reads it. Null when either
   * failed, which is dealt with here.
   */
  async function createAndRead(values: ProductFormValues, target: Target) {
    let { productId } = target;
    if (!productId) {
      const made = await createProduct(runFor(values));
      if (!made.ok) {
        await recover(made.failure, values, target);
        return null;
      }
      productId = made.productId;
      productForm.created(productId);
    }
    const read = await readBackProduct(productId, values);
    if (read.kind !== "found") {
      await recover({ problem: { kind: "lost" } }, values, { productId, product: null });
      return null;
    }
    productForm.adopt(read.product, null);
    return read.product;
  }

  async function send(values: ProductFormValues, target: Target) {
    setFailure(null);
    setSaving(true);
    try {
      const product = target.product ?? (await createAndRead(values, target));
      if (!product) return;
      const run = runFor(values);
      // A product that was just created already has the form's details.
      const failed =
        (target.productId ? await saveDetails(run, product) : null) ??
        (await saveAfterDetails(run, product));
      if (failed) return await recover(failed, values, { productId: product.id, product });
      const read = await readBackProduct(product.id, values);
      finish(read.kind === "found" ? read.product : null, values.name);
    } catch (error) {
      console.error(error);
      unsure.current = true;
      setFailure({ text: t.failures.lost, retry: true });
    } finally {
      setSaving(false);
    }
  }

  /** What the server holds after an unsure save. Null when the form can't go on. */
  async function catchUp(): Promise<Target | null> {
    const { productId, product } = productForm;
    const read = await readBackProduct(productId, form.getValues());
    if (read.kind === "unread" || read.kind === "gone") {
      const gone = read.kind === "gone";
      setFailure({ text: gone ? t.failures.gone : t.failures.unchecked, retry: !gone });
      return null;
    }
    // Still unsure: a create without an answer can yet arrive.
    if (read.kind === "absent") return { productId: null, product: null };
    unsure.current = false;
    if (!productId) productForm.created(read.productId);
    productForm.adopt(read.product, product);
    return { productId: read.productId, product: read.product };
  }

  async function checkAndSend() {
    let target: Target | null = {
      productId: productForm.productId,
      product: productForm.product,
    };
    if (unsure.current) {
      setSaving(true);
      target = await catchUp();
      setSaving(false);
      if (!target) return;
    }
    const sendTo = target;
    setShowSummary(true);
    // Enter in a kind's name saves without leaving the field.
    productForm.options.settleNames();
    await form.handleSubmit(
      (values) => send(values, sendTo),
      (invalid) => errors.focusFirstError(invalid),
    )();
  }

  function submit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (saving || readOnly) return;
    void checkAndSend();
  }

  return { saving, failure, showSummary, submit };
}
