import type { StoreCard, StoreTheme } from "@/app/lib/global/catalogTypes";

/*
  The shapes of a shopfront (DESIGN.md, The Street). The street and the error
  pages share them, so a closed front looks the same in both places.
*/

/** What a front needs of the shop behind it. A store card has all of it. */
export type ClosedFrontShop = Pick<StoreCard, "slug" | "name" | "category"> & {
  theme: Omit<StoreTheme, "bag">;
};

/** The list item that holds the front; the whole front is one control. */
export const frontItem =
  "group/front relative flex min-w-0 shrink grow basis-0 flex-col transition-[flex-grow] duration-650 ease-street data-[state=open]:grow-[7.8] max-lg:data-[state=open]:grow-[11] max-md:scroll-mt-24 max-md:scroll-mb-4 max-md:flex-none max-md:transition-none max-md:data-[state=closed]:h-[52px] max-md:data-[state=closed]:flex-row";

/** The colored bar over the glass; it carries the store's name when open. */
export const frontFascia =
  "flex h-14 flex-none items-center gap-3.5 overflow-hidden rounded-t-lg bg-store px-[18px] whitespace-nowrap text-store-on max-md:group-data-[state=open]/front:h-[54px] max-md:group-data-[state=closed]/front:h-auto max-md:group-data-[state=closed]/front:w-3.5 max-md:group-data-[state=closed]/front:rounded-se-none max-md:group-data-[state=closed]/front:rounded-es-lg max-md:group-data-[state=closed]/front:p-0";

/** The glass: the store's name, its goods, the window and the shutter. */
export const frontGlass =
  "relative flex-1 overflow-hidden border-x-8 border-store bg-store-tint group-data-[state=open]/front:border-x-12 max-lg:border-x-4 max-lg:group-data-[state=open]/front:border-x-8 group-data-[state=closed]/front:group-hover/front:bg-[color-mix(in_oklab,var(--store-tint)_80%,white)] max-md:group-data-[state=closed]/front:rounded-e-lg max-md:group-data-[state=closed]/front:border-0";

/** The control over the glass: a button on the street, a link on the error pages. */
export const frontOverlay =
  "absolute inset-0 z-5 w-full cursor-pointer rounded-t-lg bg-transparent active:bg-night-ink/8 focus-visible:-outline-offset-4 max-md:rounded-lg";
