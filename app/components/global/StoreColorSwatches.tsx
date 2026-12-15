"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { storeColors } from "@/app/helpers/global/storeColors";
import { studioSwatches, type StudioSwatchId } from "@/app/lib/global/studioOptions";

type StoreColorSwatchesProps = {
  /** The chosen color, as the hex the store would use. */
  color: string;
  onChange: (color: string) => void;
  /** The heading of the group of swatches. */
  legend: ReactNode;
  /** The name of each swatch, in the page's language. */
  labels: Record<StudioSwatchId, string>;
  /** Keeps the radio ids of two groups on one page apart. */
  idPrefix: string;
};

const radio = "peer absolute size-px opacity-0";

/*
  The store color as one radio group of swatches (DESIGN.md, Studio Band).
  The name of the color is the screen reader's word for the swatch; the
  marigold ring marks the one that is chosen, and a check in the store's own
  "on" color says so without relying on the ring alone.
*/
export default function StoreColorSwatches({
  color,
  onChange,
  legend,
  labels,
  idPrefix,
}: StoreColorSwatchesProps) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{legend}</legend>
      <div className="flex flex-wrap items-center gap-2">
        {studioSwatches.map((swatch) => (
          <span key={swatch.id} className="relative">
            <input
              type="radio"
              name={"store-color-" + idPrefix}
              id={idPrefix + "-" + swatch.id}
              checked={color === swatch.color}
              onChange={() => onChange(swatch.color)}
              className={radio}
            />
            <label
              htmlFor={idPrefix + "-" + swatch.id}
              className="relative flex size-11 cursor-pointer items-center justify-center rounded-full peer-checked:shadow-[0_0_0_3px_var(--canvas-white),0_0_0_5px_var(--marigold)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-awning-cobalt"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: swatch.color }}
                className="size-9 rounded-full shadow-[inset_0_0_0_2px_rgb(255_255_255/0.15)]"
              />
              {color === swatch.color && (
                <Check
                  aria-hidden="true"
                  strokeWidth={3.5}
                  className="pointer-events-none absolute inset-0 m-auto size-4"
                  style={{ color: storeColors(swatch.color).on_color }}
                />
              )}
              <span className="sr-only">{labels[swatch.id]}</span>
            </label>
          </span>
        ))}
      </div>
    </fieldset>
  );
}
