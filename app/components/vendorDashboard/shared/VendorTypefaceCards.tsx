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
  /** A few Arabic words under a Latin name, to show how Arabic looks in the face. */
  arabicSample: string | null;
  /** Said under the cards when the name is Arabic, or null. */
  note: string | null;
  /** Keeps the radio ids of two pages apart. */
  idPrefix: string;
};

/*
  The typeface of the store, on Create store and Store theme (build notes 08
  and 19). Every card wears its own face, so the seller sees the letter before
  choosing it. A name written in Arabic falls back to Readex Pro in every
  face, and the page says so. The radio lies unseen over its card, so the
  card is pressed, focused and read as one control.
*/
export default function VendorTypefaceCards({
  name,
  face,
  onChange,
  legend,
  labels,
  arabicSample,
  note,
  idPrefix,
}: VendorTypefaceCardsProps) {
  return (
    <fieldset className="m-0 flex min-w-0 flex-1 flex-col border-0 p-0">
      <legend className="mb-2 min-h-6 text-[0.9rem] font-semibold">{legend}</legend>
      <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3">
        {createStoreFaces.map((option) => {
          const nameStyle = { ...storeNameStyle(option.face, "productTag"), fontSize: "1.05rem", lineHeight: 1.2 };
          return (
            <span key={option.id} className="relative flex">
              <input
                type="radio"
                name={idPrefix + "-store-face"}
                id={idPrefix + "-face-" + option.id}
                aria-label={labels[option.id]}
                checked={face === option.face}
                onChange={() => onChange(option.face)}
                className="peer absolute inset-0 z-1 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
              />
              <span
                aria-hidden="true"
                className="flex min-h-19 min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-kerb-line bg-canvas-white px-3 py-2.5 text-center text-night-ink transition-colors duration-150 peer-checked:border-night-ink peer-checked:bg-night-ink peer-checked:text-canvas-white peer-hover:border-night-ink peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt peer-checked:[&>small]:text-ink-haze"
              >
                <bdi className="line-clamp-2 wrap-anywhere" style={nameStyle}>
                  {name}
                </bdi>
                {arabicSample && (
                  <span lang="ar" dir="rtl" style={{ ...nameStyle, letterSpacing: 0 }}>
                    {arabicSample}
                  </span>
                )}
                <small className="text-[0.82rem] text-dusk-ink">{labels[option.id]}</small>
              </span>
            </span>
          );
        })}
      </div>
      {note && <p className="m-0 mt-2 text-[0.85rem] text-dusk-ink">{note}</p>}
    </fieldset>
  );
}
