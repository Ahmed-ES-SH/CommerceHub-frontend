"use client";

import { CheckCircle2 } from "lucide-react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import StoreAddressBox from "@/app/components/vendorDashboard/shared/StoreAddressBox";
import StoreCopyLinkButton from "@/app/components/vendorDashboard/shared/StoreCopyLinkButton";
import CreateStoreFieldLabel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreFieldLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useStoreLink } from "@/app/hooks/dashboard/useStoreLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

type CreateStoreAddressFieldProps = {
  form: CreateStoreFormState;
};

/** An address the way a seller could write an Arabic name. */
const EXAMPLE_ADDRESS = "beit-al-zaytoun";

/*
  The web address of the store (build notes 08). It follows a Latin name until
  the seller types one, and it is checked while they type. An Arabic name asks
  the seller for an address instead. The whole address stands under the field,
  because it is there for good. A store that was rejected keeps its address,
  so the field is locked and the link can be copied.
*/
export default function CreateStoreAddressField({ form }: CreateStoreAddressFieldProps) {
  const t = useTranslation("createStore");
  const locale = useLocale();
  const { arabicName, errors, mode, slug, slugStatus, slugSuggestion, slugRef, changeSlug } = form;
  const locked = mode === "rejected";
  const address = slug.trim();
  const link = useStoreLink(locale, address);

  function takenMessage() {
    if (!slugSuggestion) return t.fields.addressTakenNoSuggestion;
    return formatMessage(t.fields.addressTaken, { suggestion: isolate(slugSuggestion) });
  }

  const error = errors.slug ?? (slugStatus === "taken" ? takenMessage() : undefined);

  function status() {
    if (locked) return t.fields.addressLocked;
    if (!address && arabicName) {
      return richMessage(t.fields.addressArabicName, { example: <bdi dir="ltr">{EXAMPLE_ADDRESS}</bdi> });
    }
    if (slugStatus === "checking") return t.fields.addressChecking;
    if (slugStatus === "free") {
      return (
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="size-4 flex-none" aria-hidden="true" focusable="false" />
          {t.fields.addressFree}
        </span>
      );
    }
    return t.fields.addressPattern;
  }

  const hint = (
    <span className="flex flex-col gap-1">
      {/* The same line for every answer, so a screen reader hears it change. */}
      <span role="status">{status()}</span>
      {address && (
        <span>
          <bdi dir="ltr" className="me-2 font-semibold wrap-anywhere text-night-ink">
            {link}
          </bdi>
          {!locked && t.fields.addressPermanent}
        </span>
      )}
    </span>
  );

  return (
    <FieldWrapper
      id="create-store-address"
      label={
        locked ? (
          t.fields.address
        ) : (
          <CreateStoreFieldLabel label={t.fields.address} need={t.fields.required} needHidden />
        )
      }
      error={error && <span role="status">{error}</span>}
      hint={error ? undefined : hint}
    >
      {(controlProps) => (
        <div className="col-span-2 flex items-center gap-2">
          <StoreAddressBox
            {...controlProps}
            inputRef={slugRef}
            value={slug}
            readOnly={locked}
            aria-required={!locked}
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
