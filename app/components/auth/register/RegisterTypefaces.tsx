"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";
import { studioFaces } from "@/app/lib/global/studioOptions";

type RegisterTypefacesProps = {
  /** The chosen typeface. */
  face: StoreFaceId;
  onChange: (face: StoreFaceId) => void;
};

const radio = "peer absolute size-px opacity-0";

/*
  The store typeface as one radio group. Every option wears its own face, so
  the seller sees the letter before the store exists.
*/
export default function RegisterTypefaces({ face, onChange }: RegisterTypefacesProps) {
  const t = useTranslation("register");

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{t.faceLabel}</legend>
      <div className="flex flex-wrap items-center gap-2">
        {studioFaces.map((option) => (
          <span key={option.id} className="relative">
            <input
              type="radio"
              name="store-face"
              id={"register-face-" + option.id}
              checked={face === option.face}
              onChange={() => onChange(option.face)}
              className={radio}
            />
            <label
              htmlFor={"register-face-" + option.id}
              style={{ ...storeNameStyle(option.face, "productTag"), fontSize: "1rem", lineHeight: 1.55 }}
              className="block min-h-11 cursor-pointer rounded-lg border-[1.5px] border-dusk-ink px-3 py-2 text-night-ink peer-checked:border-awning-cobalt peer-checked:bg-pavement peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt"
            >
              {t.faces[option.id]}
            </label>
          </span>
        ))}
      </div>
    </fieldset>
  );
}
