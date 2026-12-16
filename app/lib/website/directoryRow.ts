/*
  The shapes of a store directory row (DESIGN.md, Store Directory). The rows
  and their loading frame share them, so nothing moves when the stores arrive.
*/

/** The list. From 1080px up it owns the columns, so every name column is as wide as the longest name. */
export const directoryList =
  "border-t-2 border-night-ink lg:grid lg:grid-cols-[10px_auto_fit-content(24rem)_minmax(0,1fr)_auto] lg:gap-x-[26px]";

/** One row: post, photo, name, description, "Visit". Below 1080px the description goes under the name. */
export const directoryRow =
  "col-span-full grid grid-cols-[10px_auto_minmax(0,1fr)_auto] items-center gap-x-[26px] border-b border-kerb-line py-[22px] max-md:grid-cols-[8px_auto_minmax(0,1fr)_auto] max-md:gap-x-3.5 max-sm:py-4 lg:grid-cols-subgrid";
