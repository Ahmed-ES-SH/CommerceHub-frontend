"use client";

import Image from "next/image";
import StoreLogoField from "@/app/components/vendorDashboard/shared/StoreLogoField";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

/*
  The logo of the store (build notes 08): an image of at most 2 MB. The
  preview points at the file in the browser, and the browser frees it again
  when another file is picked.
*/
export default function CreateStoreLogoField({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const { errors, logo, logoUrl, logoRef, changeLogo, name } = form;
  const storeName = name.trim() || t.preview.defaultName;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[0.9rem] font-semibold">{t.fields.logo}</span>
      <StoreLogoField
        id="create-store-logo"
        layout="inline"
        inputRef={logoRef}
        preview={
          <div className="flex size-16 flex-none items-center justify-center overflow-hidden rounded-[10px] border border-kerb-line bg-pavement">
            {logoUrl && (
              <Image
                src={logoUrl}
                alt={formatMessage(t.fields.logoAlt, { store: isolate(storeName) })}
                width={64}
                height={64}
                className="size-full object-contain"
              />
            )}
          </div>
        }
        chooseLabel={t.fields.logoChoose}
        removeLabel={t.fields.logoRemove}
        note={t.fields.logoNote}
        error={errors.logo}
        canRemove={Boolean(logo)}
        onPick={changeLogo}
        onRemove={() => changeLogo(null)}
      />
    </div>
  );
}
