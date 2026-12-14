"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";
import { createStoreFaces } from "@/app/lib/dashboard/createStoreOptions";
import { storeNameStyle } from "@/app/lib/global/storeFaces";

const radio = "peer absolute size-px opacity-0";

/*
  The typeface of the store (build notes 08). Every card wears its own face,
  so the seller sees the letter before the store exists. A name written in
  Arabic falls back to Readex Pro in every face, and the page says so.
*/
export default function CreateStoreTypefaceCards({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const { name, face, arabicName, changeFace } = form;
  const sample = name.trim() || t.preview.defaultName;

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{t.fields.typeface}</legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {createStoreFaces.map((option) => (
          <span key={option.id} className="relative">
            <input
              type="radio"
              name="create-store-face"
              id={"create-face-" + option.id}
              checked={face === option.face}
              onChange={() => changeFace(option.face)}
              className={radio}
            />
            <label
              htmlFor={"create-face-" + option.id}
              style={{ ...storeNameStyle(option.face, "productTag"), fontSize: "1.05rem" }}
              className="flex min-h-[104px] cursor-pointer flex-col items-center justify-between gap-2 rounded-xl border-[1.5px] border-kerb-line bg-canvas-white p-3.5 text-center text-night-ink transition-colors duration-150 hover:border-night-ink peer-checked:border-night-ink peer-checked:bg-night-ink peer-checked:text-canvas-white peer-checked:[&>span]:text-ink-haze peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt"
            >
              <bdi className="line-clamp-2">{sample}</bdi>
              <span className="text-[0.82rem] text-dusk-ink">{t.faces[option.id]}</span>
            </label>
          </span>
        ))}
      </div>
      {arabicName && (
        <p className="m-0 mt-2 text-[0.85rem] text-dusk-ink">{t.fields.typefaceNote}</p>
      )}
    </fieldset>
  );
}
