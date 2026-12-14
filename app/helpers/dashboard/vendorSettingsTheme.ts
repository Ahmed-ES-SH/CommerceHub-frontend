import type { CSSProperties } from "react";
import { storeColors } from "@/app/helpers/global/storeColors";

/*
  The store layer (app/globals.css) for a store known only by its main color:
  the other three colors are calculated from it, never chosen by hand.
*/
export function vendorSettingsTheme(primaryColor: string): CSSProperties {
  const colors = storeColors(primaryColor);
  return {
    "--store-c": colors.primary_color,
    "--store-on": colors.on_color,
    "--store-tx": colors.text_color,
    "--store-tint": colors.tint_color,
  } as CSSProperties;
}
