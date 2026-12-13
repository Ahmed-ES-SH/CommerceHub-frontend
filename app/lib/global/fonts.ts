import {
  Anybody,
  Big_Shoulders,
  Courier_Prime,
  Familjen_Grotesk,
  Fredoka,
  Lalezar,
  Readex_Pro,
  Silkscreen,
  Young_Serif,
  Zilla_Slab,
} from "next/font/google";

// Latin faces set adjustFontFallback: false. The generated "<Face> Fallback"
// covers every character, so Arabic letters would stop there instead of
// reaching Lalezar or Readex Pro next in the stack (app/globals.css).

// Platform fonts (DESIGN.md, Typography). Anybody keeps its width axis so
// headings can run wide; Familjen Grotesk is the text and UI face.
const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  adjustFontFallback: false,
});

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin", "latin-ext"],
  adjustFontFallback: false,
});

// Arabic platform fonts (DESIGN.md, Arabic and Right-to-Left). They come
// second in every stack, so they only draw characters the Latin face lacks.
const lalezar = Lalezar({
  variable: "--font-lalezar",
  subsets: ["arabic"],
  weight: "400",
});

const readexPro = Readex_Pro({
  variable: "--font-readex",
  subsets: ["arabic"],
});

// Store faces (DESIGN.md, Store faces). Not preloaded: the browser only
// downloads a face when text on screen uses it.
const zillaSlab = Zilla_Slab({
  variable: "--font-store-zilla-slab",
  subsets: ["latin", "latin-ext"],
  weight: "700",
  preload: false,
  adjustFontFallback: false,
});

const youngSerif = Young_Serif({
  variable: "--font-store-young-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  preload: false,
  adjustFontFallback: false,
});

// Google now lists Big Shoulders Display as Big Shoulders with an opsz axis;
// the store face uses its display optical size (see storeFaces.ts).
const bigShoulders = Big_Shoulders({
  variable: "--font-store-big-shoulders",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  preload: false,
  adjustFontFallback: false,
});

const courierPrime = Courier_Prime({
  variable: "--font-store-courier-prime",
  subsets: ["latin", "latin-ext"],
  weight: "700",
  preload: false,
  adjustFontFallback: false,
});

const silkscreen = Silkscreen({
  variable: "--font-store-silkscreen",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  preload: false,
  adjustFontFallback: false,
});

const fredoka = Fredoka({
  variable: "--font-store-fredoka",
  subsets: ["latin", "latin-ext"],
  preload: false,
  adjustFontFallback: false,
});

/** Class names that define every font CSS variable; set once on <html>. */
export const fontVariables = [
  anybody,
  familjen,
  lalezar,
  readexPro,
  zillaSlab,
  youngSerif,
  bigShoulders,
  courierPrime,
  silkscreen,
  fredoka,
]
  .map((font) => font.variable)
  .join(" ");
