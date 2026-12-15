"use client";

import type { ReactNode } from "react";
import { createStoreFaces } from "@/app/lib/dashboard/createStoreOptions";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";

type VendorTypefaceCardsProps = {
  /** The store name that every card shows in its own face. */
  name: string;
  /** The chosen typeface. */
  face: StoreFaceId;
  onChange: (face: StoreFaceId) => void;
  /** The heading of the group of cards. */
  legend: ReactNode;
  /** The name of each typeface, in the page's language. */
  labels: Record<(typeof createStoreFaces)[number]["id"], string>;
  /** Said under the cards when the name is Arabic, or null. */
  note: string | null;
  /** Keeps the radio ids of two pages apart. */
  idPrefix: string;
};

const radio = "peer absolute size-px opacity-0";

/*
  The typeface of the store, on Create store and Store theme (build notes 08
  and 19). Every card wears its own face, so the seller sees the letter before
  choosing it. A name written in Arabic falls back to Readex Pro in every
  face, and the page says so.
*/
export default function VendorTypefaceCards({
  name,
  face,
  onChange,
  legend,
  labels,
  note,
  idPrefix,
}: VendorTypefaceCardsProps) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{legend}</legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {createStoreFaces.map((option) => (
          <span key={option.id} className="relative">
            <input
              type="radio"
              name={idPrefix + "-store-face"}
              id={idPrefix + "-face-" + option.id}
              checked={face === option.face}
              onChange={() => onChange(option.face)}
              className={radio}
            />
            <label
              htmlFor={idPrefix + "-face-" + option.id}
              style={{ ...storeNameStyle(option.face, "productTag"), fontSize: "1.05rem" }}
              className="flex min-h-[104px] cursor-pointer flex-col items-center justify-between gap-2 rounded-xl border-[1.5px] border-kerb-line bg-canvas-white p-3.5 text-center text-night-ink transition-colors duration-150 hover:border-night-ink peer-checked:border-night-ink peer-checked:bg-night-ink peer-checked:text-canvas-white peer-checked:[&>span]:text-ink-haze peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt"
            >
              <bdi className="line-clamp-2">{name}</bdi>
              <span className="text-[0.82rem] text-dusk-ink">{labels[option.id]}</span>
            </label>
          </span>
        ))}
      </div>
      {note && <p className="m-0 mt-2 text-[0.85rem] text-dusk-ink">{note}</p>}
    </fieldset>
  );
}
