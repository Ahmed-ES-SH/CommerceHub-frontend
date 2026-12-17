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
  The store typeface as one radio group. Every option shows a Latin "Aa" in
  its own face whatever the interface language, then the option's name in the
  interface font. The grid fills every row on narrow screens, so the fifth
  option is never left alone.
*/
export default function RegisterTypefaces({ face, onChange }: RegisterTypefacesProps) {
  const t = useTranslation("register");

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{t.faceLabel}</legend>
      <div className="grid grid-cols-2 gap-2 min-[440px]:grid-cols-3 lg:flex lg:flex-wrap lg:items-center">
        {studioFaces.map((option) => (
          <span key={option.id} className="relative max-[439px]:last:col-span-2">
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
              className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border-[1.5px] border-dusk-ink px-3 py-2 font-sans text-sm text-night-ink peer-checked:border-awning-cobalt peer-checked:bg-pavement peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt"
            >
              <span
                lang="en"
                dir="ltr"
                aria-hidden="true"
                style={{ ...storeNameStyle(option.face, "productTag"), fontSize: "1.1rem", lineHeight: 1 }}
              >
                Aa
              </span>
              <span>{t.faces[option.id]}</span>
            </label>
          </span>
        ))}
      </div>
    </fieldset>
  );
}
