"use client";

import StoreLogoField from "@/app/components/vendorDashboard/shared/StoreLogoField";
import StorePhotoField from "@/app/components/vendorDashboard/shared/StorePhotoField";
import CreateStoreFieldLabel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreFieldLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

/*
  The two images of a new store: the photo, which every store card shows, and
  the logo. The page asks for the photo but never waits for it.
*/
export default function CreateStoreImages({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const { photo, logo } = form.images;
  const store = isolate(form.name.trim() || t.preview.defaultName);

  return (
    <>
      <div role="group" aria-labelledby="create-store-photo-label" className="flex flex-col gap-2">
        <span id="create-store-photo-label" className="text-[0.9rem] font-semibold">
          <CreateStoreFieldLabel label={t.fields.photo} need={t.fields.recommended} />
        </span>
        <StorePhotoField
          id="create-store-photo"
          inputRef={photo.inputRef}
          url={photo.url}
          alt={formatMessage(t.fields.photoAlt, { store })}
          chooseLabel={photo.picked ? t.fields.photoReplace : t.fields.photoAdd}
          removeLabel={t.fields.photoRemove}
          note={t.fields.photoNote}
          error={photo.error}
          canRemove={photo.picked}
          onPick={photo.change}
          onRemove={() => photo.change(null)}
        />
      </div>
      <div role="group" aria-labelledby="create-store-logo-label" className="flex flex-col gap-2">
        <span id="create-store-logo-label" className="text-[0.9rem] font-semibold">
          <CreateStoreFieldLabel label={t.fields.logo} need={t.fields.optional} />
        </span>
        <StoreLogoField
          id="create-store-logo"
          inputRef={logo.inputRef}
          url={logo.url}
          alt={formatMessage(t.fields.logoAlt, { store })}
          chooseLabel={logo.picked ? t.fields.logoReplace : t.fields.logoAdd}
          removeLabel={t.fields.logoRemove}
          note={t.fields.logoNote}
          error={logo.error}
          canRemove={logo.picked}
          onPick={logo.change}
          onRemove={() => logo.change(null)}
        />
      </div>
    </>
  );
}
