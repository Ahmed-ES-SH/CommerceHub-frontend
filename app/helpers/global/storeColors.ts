import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import {
  contrastRatio,
  darkenOklabUntilReadable,
  mixInOklab,
  parseHexColor,
  toHex,
} from "@/app/helpers/global/colorMath";

type StoreColorSet = Pick<StoreTheme, "primary_color" | "on_color" | "text_color" | "tint_color">;

const NIGHT_INK = "#1b1a3a";
const PAVEMENT = "#eef0f5";
const WHITE = parseHexColor("#ffffff");
const MINIMUM_CONTRAST = 4.5;

function roundedColor(color: ReturnType<typeof parseHexColor>) {
  return parseHexColor(toHex(color));
}

function storeTextColor(fill: ReturnType<typeof parseHexColor>) {
  const fillTint = roundedColor(mixInOklab(fill, WHITE, 0.18));
  return darkenOklabUntilReadable(fill, (candidate) => {
    const text = roundedColor(candidate);
    return contrastRatio(text, fillTint) >= MINIMUM_CONTRAST
      && contrastRatio(text, parseHexColor(PAVEMENT)) >= MINIMUM_CONTRAST;
  });
}

/** Invalid input falls back to Night Ink so malformed colors never reach CSS. */
export function storeColors(primaryColor: string): StoreColorSet {
  const requestedFill = parseHexColor(primaryColor);
  const fill = roundedColor(darkenOklabUntilReadable(requestedFill, (candidate) => {
    const quantizedCandidate = roundedColor(candidate);
    return contrastRatio(WHITE, quantizedCandidate) >= MINIMUM_CONTRAST
      || contrastRatio(parseHexColor(NIGHT_INK), quantizedCandidate) >= MINIMUM_CONTRAST;
  }));
  const whiteOnFill = contrastRatio(WHITE, fill) >= MINIMUM_CONTRAST;
  return {
    primary_color: toHex(fill),
    on_color: whiteOnFill ? "#ffffff" : NIGHT_INK,
    text_color: toHex(storeTextColor(fill)),
    tint_color: toHex(roundedColor(mixInOklab(fill, WHITE, 0.18))),
  };
}
