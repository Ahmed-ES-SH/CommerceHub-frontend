import type { CSSProperties } from "react";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";

/**
 * The store layer as CSS variables (app/globals.css): set it on the element
 * a store owns, then use bg-store, text-store-on, text-store-tx, bg-store-tint.
 */
export function storeThemeStyle(theme: Omit<StoreTheme, "face" | "bag">): CSSProperties {
  return {
    "--store-c": theme.primary_color,
    "--store-on": theme.on_color,
    "--store-tx": theme.text_color,
    "--store-tint": theme.tint_color,
  } as CSSProperties;
}
