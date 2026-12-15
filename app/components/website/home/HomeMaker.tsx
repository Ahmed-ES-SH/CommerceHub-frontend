"use client";

import { useId, useState } from "react";
import HomeMakerPreview from "@/app/components/website/home/HomeMakerPreview";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeNameStyle } from "@/app/lib/global/storeFaces";
import { STORE_NAME_MAX, studioFaces, studioSwatches } from "@/app/lib/global/studioOptions";

const radio = "peer absolute size-px opacity-0";

/*
  The maker panel (DESIGN.md, Studio Band): store name, color swatches and
  type options lettering a live preview front. Nothing is saved; "Open a
  store" starts the real flow.
*/
export default function HomeMaker() {
  const t = useTranslation("home.studio");
  const id = useId();
  const [name, setName] = useState<string>(t.defaultName);
  const [swatch, setSwatch] = useState<(typeof studioSwatches)[number]>(studioSwatches[0]);
  const [face, setFace] = useState<(typeof studioFaces)[number]>(studioFaces[0]);

  return (
    <div className="grid grid-cols-[230px_1fr] items-end gap-[30px] rounded-[20px] bg-ink-raised p-[30px] max-lg:grid-cols-1 max-lg:justify-items-center max-sm:p-3.5">
      <HomeMakerPreview
        name={name.trim() || t.defaultName}
        color={swatch.color}
        face={face.face}
        openingSoon={t.openingSoon}
      />
      <form className="grid w-full gap-[18px]" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor={`${id}-name`} className="mb-1.5 block text-[0.85rem] text-ink-mist">
            {t.nameLabel}
          </label>
          <input
            id={`${id}-name`}
            type="text"
            dir="auto"
            value={name}
            maxLength={STORE_NAME_MAX}
            placeholder={t.defaultName}
            onChange={(event) => setName(event.target.value)}
            className="h-[42px] w-full rounded-[10px] border-[1.5px] border-ink-line bg-night-ink px-3 text-canvas-white placeholder:text-ink-haze focus-visible:border-marigold focus-visible:outline-0 pointer-coarse:h-11"
          />
        </div>
        <fieldset>
          <legend className="mb-1.5 text-[0.85rem] text-ink-mist">{t.color}</legend>
          {/* On touch each swatch gets a 44px cell; seven fit one row at 360px. */}
          <div className="flex flex-wrap gap-2 pointer-coarse:-mx-1.5 pointer-coarse:gap-0">
            {studioSwatches.map((option) => (
              <span key={option.id} className="relative pointer-coarse:p-1.5">
                <input
                  type="radio"
                  name={`${id}-color`}
                  id={`${id}-color-${option.id}`}
                  checked={swatch.id === option.id}
                  onChange={() => setSwatch(option)}
                  className={radio}
                />
                <label
                  htmlFor={`${id}-color-${option.id}`}
                  title={t.swatches[option.id]}
                  style={{ backgroundColor: option.color }}
                  className="block size-8 cursor-pointer rounded-full shadow-[inset_0_0_0_2px_rgb(255_255_255/0.15)] peer-checked:shadow-[0_0_0_3px_var(--ink-raised),0_0_0_5px_var(--marigold)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-marigold peer-focus-visible:outline-solid pointer-coarse:after:absolute pointer-coarse:after:inset-0"
                >
                  <span className="sr-only">{t.swatches[option.id]}</span>
                </label>
              </span>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1.5 text-[0.85rem] text-ink-mist">{t.type}</legend>
          <div className="flex flex-wrap gap-2">
            {studioFaces.map((option) => (
              <span key={option.id} className="relative">
                <input
                  type="radio"
                  name={`${id}-face`}
                  id={`${id}-face-${option.id}`}
                  checked={face.id === option.id}
                  onChange={() => setFace(option)}
                  className={radio}
                />
                <label
                  htmlFor={`${id}-face-${option.id}`}
                  style={{ ...storeNameStyle(option.face, "productTag"), fontSize: "1rem", lineHeight: 1.55 }}
                  className="block cursor-pointer rounded-lg border-[1.5px] border-ink-line px-3 py-1.5 text-canvas-white peer-checked:border-marigold peer-checked:bg-night-ink peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-marigold peer-focus-visible:outline-solid pointer-coarse:py-2.5"
                >
                  {t.faces[option.id]}
                </label>
              </span>
            ))}
          </div>
        </fieldset>
      </form>
    </div>
  );
}
