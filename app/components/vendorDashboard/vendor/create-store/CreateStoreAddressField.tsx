"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import StoreAddressBox from "@/app/components/vendorDashboard/shared/StoreAddressBox";
import StoreCopyLinkButton from "@/app/components/vendorDashboard/shared/StoreCopyLinkButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

type CreateStoreAddressFieldProps = {
  form: CreateStoreFormState;
};

/*
  The web address of the store (build notes 08). It follows the name until
  the seller types one, and it is checked while they type. A store that was
  rejected keeps its address for good, so the field is locked and the link
  can be copied.
*/
export default function CreateStoreAddressField({ form }: CreateStoreAddressFieldProps) {
  const t = useTranslation("createStore");
  const { errors, mode, slug, slugStatus, slugSuggestion, slugRef, changeSlug } = form;
  const locked = mode === "rejected";

  const taken = slugSuggestion
    ? formatMessage(t.fields.addressTaken, { suggestion: isolate(slugSuggestion) })
    : undefined;
  const error = errors.slug ?? (slugStatus === "taken" ? taken : undefined);

  function hint() {
    if (error) return undefined;
    if (locked) return t.fields.addressLocked;
    if (slugStatus === "checking") return t.fields.addressChecking;
    if (slugStatus === "notAllowed") return t.fields.addressPattern;
    if (slugStatus === "free") {
      return (
        <span className="flex items-center gap-1.5" role="status" aria-live="polite">
          <CheckCircle2 className="size-4 flex-none" aria-hidden="true" focusable="false" />
          {t.fields.addressFree}
        </span>
      );
    }
    return undefined;
  }

  return (
    <FieldWrapper
      id="create-store-address"
      label={t.fields.address}
      error={error && (
        <span className="flex items-center gap-1.5" role="status" aria-live="polite">
          {slugStatus === "taken" && (
            <AlertCircle className="size-4 flex-none" aria-hidden="true" focusable="false" />
          )}
          {error}
        </span>
      )}
      hint={hint()}
    >
      {(controlProps) => (
        <div className="col-span-2 flex flex-col gap-2 sm:flex-row sm:items-center">
          <StoreAddressBox
            {...controlProps}
            inputRef={slugRef}
            value={slug}
            readOnly={locked}
            onChange={(event) => changeSlug(event.target.value)}
          />
          {locked && (
            <StoreCopyLinkButton
              slug={slug}
              label={t.fields.copyLink}
              copiedMessage={t.fields.linkCopied}
              failedMessage={t.fields.copyFailed}
            />
          )}
        </div>
      )}
    </FieldWrapper>
  );
}
